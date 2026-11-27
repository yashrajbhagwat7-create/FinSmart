/**
 * FinSmart Server-Side Gemini AI Proxy
 * Works seamlessly on both Vercel Serverless Functions (/api/gemini)
 * and the local Node HTTP server (local_server.js).
 * Reads GEMINI_API_KEY from process.env or local .env files without exposing it to the client.
 */

const fs = require('fs');
const path = require('path');

const DEFAULT_MODEL = 'gemini-3.8-flash';
const FALLBACK_MODEL = 'gemini-3.5-flash-lite';
const ALLOWED_MODELS = new Set([
  'gemini-3.8-flash',
  'gemini-3.5-flash-lite',
  'gemini-3.5-flash',
  'gemini-4-hydrogen',
  'gemini-4-argon',
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite'
]);

const ENV_KEY_NAMES = [
  'GEMINI_API_KEY',
  'GOOGLE_GEMINI_API_KEY',
  'GOOGLE_API_KEY',
  'GEMINI_KEY'
];

function isConfiguredApiKey(value) {
  if (!value || typeof value !== 'string') return false;
  const trimmed = value.trim();
  return trimmed.length > 5 && trimmed !== 'your_google_gemini_api_key_here';
}

function isValidModelName(model) {
  return typeof model === 'string' && /^gemini-[a-z0-9.-]+$/i.test(model.trim());
}

function stripWrappingQuotes(value) {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  // Remove trailing inline comment when value is unquoted
  return trimmed.replace(/\s+#.*$/, '').trim();
}

function parseEnvContent(content) {
  const parsed = {};
  const lines = content.split(/\r?\n/);

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;

    const cleanLine = line.startsWith('export ') ? line.slice(7).trim() : line;
    const eqIndex = cleanLine.indexOf('=');
    if (eqIndex <= 0) continue;

    const key = cleanLine.slice(0, eqIndex).trim();
    const rawVal = cleanLine.slice(eqIndex + 1);
    if (!key) continue;

    parsed[key] = stripWrappingQuotes(rawVal);
  }

  return parsed;
}

function getCandidateEnvFiles(rootDir) {
  const candidates = [];
  const pushIfFile = (filePath) => {
    try {
      if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        candidates.push(filePath);
      }
    } catch (e) {}
  };

  // Support standard root .env files as well as .env/ or env/ folders
  pushIfFile(path.join(rootDir, '.env.local'));
  pushIfFile(path.join(rootDir, '.env'));

  for (const folderName of ['.env', 'env']) {
    const folderPath = path.join(rootDir, folderName);
    try {
      if (fs.existsSync(folderPath) && fs.statSync(folderPath).isDirectory()) {
        const entries = fs.readdirSync(folderPath, { withFileTypes: true });
        for (const entry of entries) {
          if (entry.isFile() && (entry.name === '.env' || entry.name.endsWith('.env'))) {
            candidates.push(path.join(folderPath, entry.name));
          }
        }
      }
    } catch (e) {}
  }

  return candidates;
}

function resolveEnvConfig() {
  const rootDir = path.resolve(__dirname, '..');
  const fileVars = {};

  for (const filePath of getCandidateEnvFiles(rootDir)) {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      const parsed = parseEnvContent(content);
      for (const [k, v] of Object.entries(parsed)) {
        if (fileVars[k] === undefined || fileVars[k] === '') {
          fileVars[k] = v;
        }
      }
    } catch (e) {}
  }

  let apiKey = '';
  for (const keyName of ENV_KEY_NAMES) {
    const fileVal = fileVars[keyName] ? stripWrappingQuotes(String(fileVars[keyName])) : '';
    if (isConfiguredApiKey(fileVal)) {
      apiKey = fileVal;
      break;
    }
    const procVal = process.env[keyName] ? stripWrappingQuotes(String(process.env[keyName])) : '';
    if (isConfiguredApiKey(procVal)) {
      apiKey = procVal;
      break;
    }
  }

  const rawModel = stripWrappingQuotes(
    String(fileVars.GEMINI_MODEL || process.env.GEMINI_MODEL || DEFAULT_MODEL)
  );
  const defaultModel = ALLOWED_MODELS.has(rawModel) || isValidModelName(rawModel)
    ? rawModel
    : DEFAULT_MODEL;

  return { apiKey, defaultModel };
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=UTF-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    return req.body.trim() ? JSON.parse(req.body) : {};
  }

  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1024 * 1024) {
        reject(new Error('Request payload too large'));
      }
    });
    req.on('end', () => {
      if (!raw.trim()) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (e) {
        reject(new Error('Invalid JSON request body'));
      }
    });
    req.on('error', reject);
  });
}

async function discoverWorkingGeminiModel(apiKey, excludedModel = '') {
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`);
    if (!res.ok) return null;
    const data = await res.json().catch(() => null);
    const models = Array.isArray(data?.models) ? data.models : [];
    const supported = models
      .filter(m =>
        Array.isArray(m.supportedGenerationMethods) &&
        m.supportedGenerationMethods.includes('generateContent') &&
        typeof m.name === 'string' &&
        m.name.includes('gemini')
      )
      .map(m => m.name.replace(/^models\//, ''))
      .filter(id => id !== excludedModel && !id.includes('embedding') && !id.includes('tts') && !id.includes('image'));

    if (supported.length === 0) return null;

    for (const pref of ALLOWED_MODELS) {
      if (pref !== excludedModel && supported.includes(pref)) return pref;
    }
    return supported.find(id => id.includes('flash')) || supported[0];
  } catch (e) {
    return null;
  }
}

async function callGeminiEndpoint(model, apiKey, payload) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const data = await response.json().catch(() => ({}));
  return { response, data };
}

module.exports = async function handler(req, res) {
  const { apiKey, defaultModel } = resolveEnvConfig();

  if (req.method === 'GET') {
    return sendJson(res, 200, {
      available: isConfiguredApiKey(apiKey),
      defaultModel
    });
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return sendJson(res, 405, { error: { message: 'Method Not Allowed' } });
  }

  if (!isConfiguredApiKey(apiKey)) {
    return sendJson(res, 400, {
      error: {
        code: 'MISSING_SERVER_KEY',
        message: 'Server Gemini API key is not configured. Set GEMINI_API_KEY in Vercel Project Settings -> Environment Variables (or local .env).'
      }
    });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return sendJson(res, 400, { error: { message: err.message || 'Invalid JSON body' } });
  }

  const requestedModel = typeof body.model === 'string' ? body.model.trim() : defaultModel;
  let activeModel = ALLOWED_MODELS.has(requestedModel) || isValidModelName(requestedModel)
    ? requestedModel
    : defaultModel;

  const isPing = body.action === 'ping';
  const payload = isPing
    ? {
        contents: [{ parts: [{ text: 'Respond with exactly one word: READY.' }] }],
        generationConfig: { maxOutputTokens: 1024, temperature: 0.1 }
      }
    : {
        contents: body.contents,
        generationConfig: body.generationConfig || {
          responseMimeType: 'application/json',
          temperature: 0.7,
          maxOutputTokens: 8192
        }
      };

  if (!isPing && (!Array.isArray(payload.contents) || payload.contents.length === 0)) {
    return sendJson(res, 400, { error: { message: 'Missing Gemini contents payload.' } });
  }

  try {
    let { response, data } = await callGeminiEndpoint(activeModel, apiKey, payload);

    if (!response.ok && (response.status === 404 || response.status === 503)) {
      const discovered = await discoverWorkingGeminiModel(apiKey, activeModel);
      const nextModel = discovered || (activeModel !== FALLBACK_MODEL ? FALLBACK_MODEL : null);
      if (nextModel) {
        activeModel = nextModel;
        ({ response, data } = await callGeminiEndpoint(activeModel, apiKey, payload));
      }
    }

    if (!response.ok) {
      return sendJson(res, response.status, data);
    }

    return sendJson(res, 200, { ...data, modelUsed: activeModel });
  } catch (err) {
    return sendJson(res, 502, {
      error: {
        message: `Proxy error connecting to Gemini API: ${err.message || 'Unknown error'}`
      }
    });
  }
};
