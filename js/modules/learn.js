/**
 * FinSmart Financial Education Learning Hub
 * Displays 10 comprehensive deep-dive educational modules with:
 * - Multi-section deep dives, formulas, comparison tables & callouts
 * - Real-world Indian Rupee (₹) case studies & essential vocabulary
 * - Curated external articles & official regulatory links (RBI, SEBI, AMFI, IRDAI, Income Tax India, EPFO, PFRDA, Varsity, CFI, Khan Academy)
 * - Multi-question interactive comprehension quizzes synced to Supabase
 */

import { LEARN_TOPICS } from '../data/learnData.js';
import { state } from './state.js';

let activeCategoryFilter = 'all';
let activeSearchQuery = '';

export function renderLearnPage(container) {
  if (!container) return;

  const categories = [
    { id: 'all', label: 'All Modules (10)' },
    { id: 'saving', label: 'Saving & Budgeting' },
    { id: 'investing', label: 'Investing & Goals' },
    { id: 'debt', label: 'Credit & Debt' },
    { id: 'insurance', label: 'Insurance & Risk' },
    { id: 'knowledge', label: 'Economics & Taxes' }
  ];

  const query = activeSearchQuery.trim().toLowerCase();
  const filteredTopics = LEARN_TOPICS.filter(t => {
    const matchesCat = activeCategoryFilter === 'all' || t.category === activeCategoryFilter;
    if (!matchesCat) return false;
    if (!query) return true;
    const searchable = [
      t.title,
      t.summary,
      t.categoryName,
      ...(t.keyTerms || []).map(k => `${k.term} ${k.definition}`),
      ...(t.resources || []).map(r => `${r.title} ${r.source}`)
    ].join(' ').toLowerCase();
    return searchable.includes(query);
  });

  const totalModules = LEARN_TOPICS.length;
  const completedCount = state.getCompletedTopicsCount();
  const progressPct = Math.round((completedCount / (totalModules || 1)) * 100);
  const progressMap = state.learningProgress || {};

  const html = `
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <!-- Hub Header -->
      <div class="text-center max-w-3xl mx-auto mb-8">
        <div class="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
          <i data-lucide="book-open" class="w-3.5 h-3.5"></i> Financial Literacy Academy
        </div>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Master Your Money, Step by Step
        </h1>
        <p class="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
          Structured, in-depth personal finance tutorials with formulas, comparison tables, Indian Rupee (₹) case studies, curated external articles, and practice checks.
        </p>
      </div>

      <!-- Learning Progress Tracker Card -->
      <div class="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-xs mb-6 max-w-4xl mx-auto">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <i data-lucide="graduation-cap" class="w-5 h-5"></i>
            </div>
            <div>
              <h2 class="text-sm font-bold text-slate-900">Your Learning Progress</h2>
              <p class="text-xs text-slate-500">
                ${state.currentUser
                  ? 'Synced automatically with your FinSmart cloud profile.'
                  : 'Progress saved locally. <a href="#login" class="text-emerald-700 font-semibold underline">Sign in</a> to sync across devices.'}
              </p>
            </div>
          </div>
          <div class="text-left sm:text-right">
            <span class="text-lg font-black text-emerald-700">${completedCount} / ${totalModules}</span>
            <span class="text-xs text-slate-500 font-semibold ml-1">Modules Completed (${progressPct}%)</span>
          </div>
        </div>
        <div class="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
          <div class="bg-gradient-to-r from-emerald-500 to-teal-400 h-2.5 rounded-full transition-all duration-500" style="width: ${progressPct}%"></div>
        </div>
      </div>

      <!-- Search Input -->
      <div class="max-w-xl mx-auto mb-5 relative">
        <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
          <i data-lucide="search" class="w-4 h-4"></i>
        </span>
        <input
          type="search"
          id="learn-search-input"
          value="${escapeHtml(activeSearchQuery)}"
          placeholder="Search topics, terms, or guides (e.g. CIBIL, SIP, 80C, Rule of 72, Liquid Fund)..."
          class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-xs sm:text-sm text-slate-800 outline-none transition"
        />
      </div>

      <!-- Category Filter Pills -->
      <div class="flex items-center justify-center flex-wrap gap-2 mb-10" id="learn-filter-container">
        ${categories.map(c => `
          <button 
            type="button" 
            class="learn-filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${activeCategoryFilter === c.id ? 'bg-navy-900 text-white shadow-sm' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'}"
            data-cat="${c.id}">
            ${c.label}
          </button>
        `).join('')}
      </div>

      <!-- Topics Grid -->
      ${filteredTopics.length === 0 ? `
        <div class="bg-white rounded-2xl p-10 border border-slate-200 text-center max-w-lg mx-auto mb-12">
          <i data-lucide="search-x" class="w-8 h-8 text-slate-400 mx-auto mb-2"></i>
          <h3 class="text-base font-bold text-slate-800">No matching modules found</h3>
          <p class="text-xs text-slate-500 mt-1 mb-4">Try clearing your search or switching back to All Modules.</p>
          <button type="button" id="btn-reset-learn-filter" class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold">
            Show All Modules
          </button>
        </div>
      ` : `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          ${filteredTopics.map(topic => {
            const entry = progressMap[topic.id];
            const isCompleted = Boolean(entry?.completed);
            const isStarted = Boolean(entry && !isCompleted);
            const resourceCount = (topic.resources || []).length;
            const quizCount = 1 + (topic.bonusQuestions ? topic.bonusQuestions.length : 0);
            return `
            <div class="bg-white rounded-2xl p-6 border ${isCompleted ? 'border-emerald-300 bg-emerald-50/10' : 'border-slate-200'} hover:border-emerald-400/80 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div class="flex items-start justify-between gap-3 mb-4">
                  <div class="w-12 h-12 rounded-xl ${isCompleted ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-700'} flex items-center justify-center group-hover:scale-105 transition-transform">
                    <i data-lucide="${isCompleted ? 'check' : topic.icon}" class="w-6 h-6"></i>
                  </div>
                  <div class="flex flex-col items-end gap-1.5">
                    <div class="flex items-center gap-1.5">
                      ${topic.level ? `
                        <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          topic.level === 'Intermediate' ? 'bg-indigo-50 text-indigo-700' :
                          topic.level === 'Essential' ? 'bg-amber-50 text-amber-800' :
                          'bg-teal-50 text-teal-700'
                        }">
                          ${topic.level}
                        </span>
                      ` : ''}
                      <span class="text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full flex items-center gap-1">
                        <i data-lucide="clock" class="w-3 h-3"></i> ${topic.readTime}
                      </span>
                    </div>
                    ${isCompleted ? `
                      <span class="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <i data-lucide="check-circle-2" class="w-3 h-3"></i> Completed
                      </span>
                    ` : isStarted ? `
                      <span class="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                        In Progress
                      </span>
                    ` : ''}
                  </div>
                </div>

                <div class="text-[11px] font-bold text-emerald-800 uppercase tracking-wider mb-1">
                  ${topic.categoryName}
                </div>
                <h3 class="text-lg font-bold text-slate-900 group-hover:text-emerald-800 transition">
                  ${topic.title}
                </h3>
                <p class="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed line-clamp-3">
                  ${topic.summary}
                </p>
              </div>

              <div class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <span class="text-[11px] font-medium text-slate-500 flex items-center gap-1.5">
                  <i data-lucide="library" class="w-3.5 h-3.5 text-slate-400"></i>
                  <span>${resourceCount} Articles • ${quizCount} Qs</span>
                </span>
                <button 
                  type="button" 
                  class="btn-open-topic inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 group-hover:text-emerald-800 shrink-0"
                  data-id="${topic.id}">
                  ${isCompleted ? 'Review Guide' : 'Read Guide'} <i data-lucide="arrow-right" class="w-4 h-4 group-hover:translate-x-1 transition-transform"></i>
                </button>
              </div>
            </div>
          `;}).join('')}
        </div>
      `}

      <!-- Educational Disclaimer Banner -->
      <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 text-center text-xs text-slate-600">
        <i data-lucide="info" class="w-4 h-4 inline-block text-slate-400 mr-1.5 -mt-0.5"></i>
        <strong>Educational Purpose:</strong> All educational content and external reference links on FinSmart are curated for financial literacy awareness and research. External articles open in a new tab on their respective official or educational domains.
      </div>
    </div>
  `;

  container.innerHTML = html;
  if (window.lucide) window.lucide.createIcons();

  // Search handler
  const searchInput = container.querySelector('#learn-search-input');
  searchInput?.addEventListener('input', (e) => {
    activeSearchQuery = e.target.value;
    renderLearnPage(container);
    const updatedInput = container.querySelector('#learn-search-input');
    if (updatedInput) {
      updatedInput.focus();
      updatedInput.setSelectionRange(updatedInput.value.length, updatedInput.value.length);
    }
  });

  container.querySelector('#btn-reset-learn-filter')?.addEventListener('click', () => {
    activeCategoryFilter = 'all';
    activeSearchQuery = '';
    renderLearnPage(container);
  });

  // Attach filter buttons
  container.querySelectorAll('.learn-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategoryFilter = btn.getAttribute('data-cat');
      renderLearnPage(container);
    });
  });

  // Attach card open buttons
  container.querySelectorAll('.btn-open-topic').forEach(btn => {
    btn.addEventListener('click', () => {
      const topicId = btn.getAttribute('data-id');
      const topic = LEARN_TOPICS.find(t => t.id === topicId);
      if (topic) openLearnTopicModal(topic);
    });
  });
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getSourceBadgeClass(source = '') {
  const s = source.toLowerCase();
  if (s.includes('rbi') || s.includes('sebi') || s.includes('irdai') || s.includes('income tax') || s.includes('ncfe') || s.includes('epfo') || s.includes('india post') || s.includes('pfrda') || s.includes('nps trust')) {
    return 'bg-sky-100 text-sky-900 border-sky-200';
  }
  if (s.includes('amfi') || s.includes('mutual funds')) return 'bg-teal-100 text-teal-900 border-teal-200';
  if (s.includes('varsity') || s.includes('khan academy') || s.includes('ditto')) return 'bg-indigo-100 text-indigo-900 border-indigo-200';
  if (s.includes('corporate finance institute') || s.includes('cfi')) return 'bg-emerald-100 text-emerald-900 border-emerald-200';
  return 'bg-slate-100 text-slate-800 border-slate-200';
}

function renderDeepSection(sec) {
  const calloutStyles = {
    tip: {
      wrap: 'bg-emerald-50 border-emerald-300 text-emerald-950',
      icon: 'lightbulb',
      iconColor: 'text-emerald-700'
    },
    warning: {
      wrap: 'bg-amber-50 border-amber-300 text-amber-950',
      icon: 'alert-triangle',
      iconColor: 'text-amber-700'
    },
    rule: {
      wrap: 'bg-sky-50 border-sky-300 text-sky-950',
      icon: 'shield-check',
      iconColor: 'text-sky-700'
    }
  };

  const calloutCfg = sec.callout ? (calloutStyles[sec.callout.type] || calloutStyles.tip) : null;

  return `
    <div class="bg-slate-50/70 rounded-2xl p-5 sm:p-6 border border-slate-200/90 space-y-4">
      <h4 class="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
        <span class="w-1.5 h-5 rounded-full bg-emerald-600 inline-block shrink-0"></span>
        <span>${sec.heading}</span>
      </h4>

      ${(sec.paragraphs || []).map(p => `
        <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${p}</p>
      `).join('')}

      ${sec.formula ? `
        <div class="bg-navy-900 text-white rounded-xl p-4 border border-navy-800">
          <div class="text-[10px] font-bold uppercase tracking-wider text-emerald-400 mb-1.5 flex items-center gap-1.5">
            <i data-lucide="function-square" class="w-3.5 h-3.5"></i> ${sec.formula.label}
          </div>
          <code class="block text-xs sm:text-sm font-mono text-emerald-200 bg-navy-950/70 px-3 py-2.5 rounded-lg border border-navy-800 overflow-x-auto">
            ${sec.formula.expression}
          </code>
          ${sec.formula.example ? `
            <p class="text-[11px] sm:text-xs text-slate-300 mt-2">
              <strong class="text-white">Example:</strong> ${sec.formula.example}
            </p>
          ` : ''}
        </div>
      ` : ''}

      ${sec.bullets ? `
        <ul class="space-y-2.5">
          ${sec.bullets.map(b => `
            <li class="bg-white rounded-xl p-3.5 border border-slate-200/80 text-xs sm:text-sm">
              <strong class="text-slate-900 font-bold block mb-0.5">${b.title}</strong>
              <span class="text-slate-600 leading-relaxed">${b.detail}</span>
            </li>
          `).join('')}
        </ul>
      ` : ''}

      ${sec.comparisonTable ? `
        <div class="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-navy-900 text-white">
                ${sec.comparisonTable.headers.map(h => `<th class="p-3 font-bold">${h}</th>`).join('')}
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${sec.comparisonTable.rows.map((row, idx) => `
                <tr class="${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}">
                  ${row.map((cell, cIdx) => `
                    <td class="p-3 ${cIdx === 0 ? 'font-bold text-slate-900' : 'text-slate-700'} align-top">${cell}</td>
                  `).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : ''}

      ${sec.callout && calloutCfg ? `
        <div class="rounded-xl p-4 border ${calloutCfg.wrap} text-xs sm:text-sm flex items-start gap-2.5">
          <i data-lucide="${calloutCfg.icon}" class="w-4 h-4 ${calloutCfg.iconColor} shrink-0 mt-0.5"></i>
          <div>
            <strong class="font-bold block mb-0.5">${sec.callout.title}</strong>
            <span class="leading-relaxed">${sec.callout.text}</span>
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Interactive Modal for in-depth educational topic study
 */
export function openLearnTopicModal(topic) {
  let modalContainer = document.getElementById('learn-modal-backdrop');
  if (!modalContainer) {
    modalContainer = document.createElement('div');
    modalContainer.id = 'learn-modal-backdrop';
    document.body.appendChild(modalContainer);
  }

  modalContainer.className = 'fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-navy-950/75 backdrop-blur-xs overflow-y-auto animate-fade-in';

  const allQuizQuestions = [
    topic.miniQuiz,
    ...(Array.isArray(topic.bonusQuestions) ? topic.bonusQuestions : [])
  ].filter(Boolean);

  modalContainer.innerHTML = `
    <div id="learn-modal-scroll" class="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 relative my-auto">
      <!-- Modal Header -->
      <div class="sticky top-0 bg-white/95 backdrop-blur-md px-6 sm:px-8 py-4 sm:py-5 border-b border-slate-200 z-20">
        <div class="flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <i data-lucide="${topic.icon}" class="w-5 h-5"></i>
            </div>
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-[11px] font-bold text-emerald-800 uppercase tracking-wider">${topic.categoryName}</span>
                ${topic.level ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">${topic.level}</span>` : ''}
                <span class="text-[11px] text-slate-500 font-medium">• ${topic.readTime}</span>
              </div>
              <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 truncate">${topic.title}</h2>
            </div>
          </div>

          <button id="btn-close-modal" type="button" class="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition shrink-0">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>

        <!-- Quick-Jump Article TOC Strip -->
        <div class="flex items-center gap-1.5 overflow-x-auto pt-3 mt-3 border-t border-slate-100 scrollbar-none text-[11px] font-semibold">
          <button type="button" data-jump="#learn-sec-overview" class="learn-toc-btn shrink-0 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 transition">Overview</button>
          ${topic.sections?.length ? `<button type="button" data-jump="#learn-sec-deepdive" class="learn-toc-btn shrink-0 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 transition">Deep Dive</button>` : ''}
          <button type="button" data-jump="#learn-sec-scenario" class="learn-toc-btn shrink-0 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 transition">Case Study (₹)</button>
          <button type="button" data-jump="#learn-sec-glossary" class="learn-toc-btn shrink-0 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 transition">Glossary</button>
          <button type="button" data-jump="#learn-sec-tips" class="learn-toc-btn shrink-0 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 transition">Action Plan</button>
          ${topic.resources?.length ? `<button type="button" data-jump="#learn-sec-resources" class="learn-toc-btn shrink-0 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 transition">Articles & Links (${topic.resources.length})</button>` : ''}
          <button type="button" data-jump="#learn-sec-quiz" class="learn-toc-btn shrink-0 px-2.5 py-1 rounded-lg bg-navy-900 text-white hover:bg-navy-800 transition">Practice Quiz (${allQuizQuestions.length})</button>
        </div>
      </div>

      <!-- Modal Body -->
      <div class="p-6 sm:p-8 space-y-8">
        <!-- Overview & Learning Objectives -->
        <div id="learn-sec-overview" class="space-y-5">
          ${topic.learningObjectives?.length ? `
            <div class="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 sm:p-5">
              <div class="text-xs font-bold uppercase tracking-wider text-emerald-900 mb-2 flex items-center gap-1.5">
                <i data-lucide="target" class="w-4 h-4 text-emerald-700"></i> What You Will Learn
              </div>
              <ul class="space-y-1.5 text-xs sm:text-sm text-emerald-950">
                ${topic.learningObjectives.map(obj => `
                  <li class="flex items-start gap-2">
                    <i data-lucide="check" class="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"></i>
                    <span>${obj}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          ` : ''}

          <div>
            <h3 class="text-sm font-bold uppercase tracking-wider text-slate-600 mb-2">The Core Concept</h3>
            <p class="text-sm sm:text-base text-slate-700 leading-relaxed">
              ${topic.description}
            </p>
          </div>
        </div>

        <!-- Structured Multi-Section Deep Dive -->
        ${topic.sections?.length ? `
          <div id="learn-sec-deepdive" class="space-y-5">
            <h3 class="text-sm font-bold uppercase tracking-wider text-slate-600 flex items-center gap-2">
              <i data-lucide="layers" class="w-4 h-4 text-emerald-700"></i> Detailed Concept Breakdown
            </h3>
            <div class="space-y-5">
              ${topic.sections.map(sec => renderDeepSection(sec)).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Real World Indian Rupee Example Card -->
        <div id="learn-sec-scenario" class="bg-gradient-to-br from-emerald-50/80 to-teal-50/50 rounded-2xl p-5 sm:p-6 border border-emerald-200/80">
          <div class="flex items-center gap-2 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
            <i data-lucide="calculator" class="w-4 h-4"></i> Real-World Case Study (₹ INR)
          </div>
          <p class="text-sm font-semibold text-slate-900 mb-4">${topic.example.scenario}</p>
          <div class="space-y-2.5">
            ${topic.example.breakdown.map(b => `
              <div class="bg-white/90 rounded-xl p-3.5 border border-emerald-100 text-xs sm:text-sm">
                <strong class="text-slate-900 block font-semibold mb-0.5">${b.label}</strong>
                <span class="text-slate-600 leading-relaxed">${b.detail}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Key Financial Terms -->
        <div id="learn-sec-glossary">
          <h3 class="text-sm font-bold uppercase tracking-wider text-slate-600 mb-3 flex items-center gap-2">
            <i data-lucide="bookmark" class="w-4 h-4 text-emerald-700"></i> Essential Vocabulary
          </h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${topic.keyTerms.map(t => `
              <div class="bg-slate-50 rounded-xl p-3.5 border border-slate-200/80 text-xs">
                <strong class="block font-bold text-xs mb-1 text-emerald-900">${t.term}</strong>
                <span class="text-slate-600 leading-relaxed">${t.definition}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Practical Action Tips -->
        <div id="learn-sec-tips">
          <h3 class="text-sm font-bold uppercase tracking-wider text-slate-600 mb-3 flex items-center gap-2">
            <i data-lucide="check-circle" class="w-4 h-4 text-teal-700"></i> Actionable Next Steps
          </h3>
          <ul class="space-y-2.5 text-xs sm:text-sm text-slate-700">
            ${topic.practicalTips.map(tip => `
              <li class="flex items-start gap-2.5 bg-slate-50/60 p-3 rounded-xl border border-slate-200/60">
                <i data-lucide="arrow-right-circle" class="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"></i>
                <span>${tip}</span>
              </li>
            `).join('')}
          </ul>
        </div>

        <!-- Curated External Articles & Official Resources -->
        ${topic.resources?.length ? `
          <div id="learn-sec-resources" class="bg-slate-50 rounded-2xl p-5 sm:p-6 border border-slate-200">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h3 class="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                  <i data-lucide="globe" class="w-4 h-4 text-emerald-700"></i> Recommended Articles & Official References
                </h3>
                <p class="text-xs text-slate-500 mt-0.5">Explore deeper tutorials, regulatory portals, and solved examples from trusted sources.</p>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              ${topic.resources.map(res => `
                <a
                  href="${res.url}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="group bg-white hover:bg-emerald-50/40 rounded-xl p-4 border border-slate-200 hover:border-emerald-400 transition flex flex-col justify-between gap-2 shadow-2xs"
                >
                  <div>
                    <div class="flex items-center justify-between gap-2 mb-2">
                      <span class="px-2 py-0.5 rounded-md border text-[10px] font-bold ${getSourceBadgeClass(res.source)}">
                        ${res.source}
                      </span>
                      <span class="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">
                        ${res.type || 'Article'}
                      </span>
                    </div>
                    <h4 class="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-emerald-800 transition leading-snug">
                      ${res.title}
                    </h4>
                    ${res.description ? `
                      <p class="text-[11px] text-slate-600 mt-1.5 leading-relaxed">${res.description}</p>
                    ` : ''}
                  </div>
                  <div class="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-emerald-700 group-hover:text-emerald-800">
                    <span>Read External Resource</span>
                    <i data-lucide="external-link" class="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"></i>
                  </div>
                </a>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Multi-Question Practice Check Section -->
        <div id="learn-sec-quiz" class="bg-navy-900 text-white rounded-2xl p-5 sm:p-6 space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-navy-800 pb-4">
            <div>
              <div class="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
                <i data-lucide="help-circle" class="w-4 h-4"></i> Test Your Understanding (${allQuizQuestions.length} Practice Check${allQuizQuestions.length > 1 ? 's' : ''})
              </div>
              <p class="text-xs text-slate-300">
                Answer ${allQuizQuestions.length > 1 ? 'all questions below' : 'the question below'} to record your module practice score and complete this module.
              </p>
            </div>
            <span id="learn-quiz-progress-badge" class="self-start sm:self-center px-3 py-1 rounded-full bg-navy-800 border border-navy-700 text-[11px] font-bold text-emerald-300">
              Answered: 0 / ${allQuizQuestions.length}
            </span>
          </div>

          <div class="space-y-6">
            ${allQuizQuestions.map((q, qIdx) => `
              <div class="learn-quiz-item bg-navy-950/40 rounded-2xl p-4 sm:p-5 border border-navy-800" data-qidx="${qIdx}">
                <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Question ${qIdx + 1} of ${allQuizQuestions.length}
                </div>
                <h4 class="text-sm sm:text-base font-bold text-white mb-4 leading-snug">
                  ${q.question}
                </h4>

                <div class="space-y-2">
                  ${q.options.map((opt, oIdx) => `
                    <button
                      type="button"
                      class="mini-quiz-opt w-full text-left p-3 rounded-xl bg-navy-800 hover:bg-navy-700 border border-navy-700 text-xs sm:text-sm text-slate-200 transition"
                      data-qidx="${qIdx}"
                      data-idx="${oIdx}">
                      ${opt}
                    </button>
                  `).join('')}
                </div>

                <div class="mini-quiz-feedback mt-4 p-4 rounded-xl text-xs sm:text-sm hidden leading-relaxed" data-qidx="${qIdx}"></div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Modal Footer -->
      <div class="sticky bottom-0 bg-slate-50 px-6 py-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 z-20">
        <a href="#calculators" class="btn-goto-calc text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1.5">
          <i data-lucide="calculator" class="w-4 h-4"></i> ${topic.relatedCalcLabel || 'Try Related Calculator'}
        </a>
        <div class="flex items-center gap-2.5 ml-auto">
          <button id="btn-toggle-topic-complete" type="button" class="px-4 py-2 rounded-xl border text-xs font-bold transition flex items-center gap-1.5">
          </button>
          <button id="btn-close-modal-bottom" type="button" class="px-5 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold transition">
            Done Reading
          </button>
        </div>
      </div>
    </div>
  `;

  if (window.lucide) window.lucide.createIcons();

  // Quick-jump TOC smooth scrolling inside modal
  modalContainer.querySelectorAll('.learn-toc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetSel = btn.getAttribute('data-jump');
      const targetEl = targetSel ? modalContainer.querySelector(targetSel) : null;
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Record that user accessed this module (preserves completed=true if already completed)
  state.saveLearningProgress(topic.id, false).then(() => {
    refreshLearnViewIfActive();
  });

  const refreshLearnViewIfActive = () => {
    if (state.currentRoute === 'learn') {
      const appMain = document.getElementById('app-main');
      if (appMain) renderLearnPage(appMain);
    }
  };

  const toggleBtn = modalContainer.querySelector('#btn-toggle-topic-complete');
  const syncToggleBtn = () => {
    if (!toggleBtn) return;
    const isCompleted = Boolean(state.learningProgress?.[topic.id]?.completed);
    if (isCompleted) {
      toggleBtn.className = 'px-4 py-2 rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-800 text-xs font-bold transition flex items-center gap-1.5';
      toggleBtn.innerHTML = `<i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-emerald-600"></i> Completed`;
    } else {
      toggleBtn.className = 'px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 text-xs font-bold transition flex items-center gap-1.5';
      toggleBtn.innerHTML = `<i data-lucide="check" class="w-3.5 h-3.5"></i> Mark Complete`;
    }
    if (window.lucide) window.lucide.createIcons();
  };
  syncToggleBtn();

  toggleBtn?.addEventListener('click', async () => {
    const currentlyCompleted = Boolean(state.learningProgress?.[topic.id]?.completed);
    await state.saveLearningProgress(topic.id, !currentlyCompleted, { force: true });
    syncToggleBtn();
    refreshLearnViewIfActive();
  });

  // Close handlers
  const closeModal = () => {
    modalContainer.remove();
    refreshLearnViewIfActive();
  };

  modalContainer.querySelector('#btn-close-modal')?.addEventListener('click', closeModal);
  modalContainer.querySelector('#btn-close-modal-bottom')?.addEventListener('click', async () => {
    await state.saveLearningProgress(topic.id, true, { force: true });
    closeModal();
  });
  modalContainer.querySelector('.btn-goto-calc')?.addEventListener('click', closeModal);
  modalContainer.addEventListener('click', (e) => {
    if (e.target === modalContainer) closeModal();
  });

  // Multi-Question Practice Quiz Handler
  const answeredResults = new Map();
  let hasRecordedPracticeQuiz = false;
  const progressBadge = modalContainer.querySelector('#learn-quiz-progress-badge');

  modalContainer.querySelectorAll('.mini-quiz-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      const qIdx = parseInt(btn.getAttribute('data-qidx'), 10);
      if (answeredResults.has(qIdx)) return;

      const questionObj = allQuizQuestions[qIdx];
      if (!questionObj) return;

      const selectedIndex = parseInt(btn.getAttribute('data-idx'), 10);
      const isCorrect = selectedIndex === questionObj.correctIndex;
      answeredResults.set(qIdx, isCorrect);

      const qContainer = modalContainer.querySelector(`.learn-quiz-item[data-qidx="${qIdx}"]`);
      const qButtons = qContainer?.querySelectorAll('.mini-quiz-opt') || [];
      const feedbackEl = qContainer?.querySelector('.mini-quiz-feedback');

      qButtons.forEach(b => {
        b.disabled = true;
        b.classList.remove('hover:bg-navy-700');
        b.classList.add('opacity-70');
      });

      if (isCorrect) {
        btn.classList.remove('opacity-70', 'bg-navy-800');
        btn.classList.add('bg-emerald-700', 'border-emerald-500', 'text-white');
        if (feedbackEl) {
          feedbackEl.className = 'mini-quiz-feedback mt-4 p-4 rounded-xl text-xs sm:text-sm bg-emerald-900/60 border border-emerald-500/50 text-emerald-200 leading-relaxed';
          feedbackEl.innerHTML = `
            <strong class="block font-bold mb-1 text-emerald-300">✓ Correct!</strong>
            ${questionObj.explanation}
          `;
        }
      } else {
        btn.classList.remove('opacity-70', 'bg-navy-800');
        btn.classList.add('bg-rose-900/80', 'border-rose-500', 'text-white');

        const correctBtn = qContainer?.querySelector(`.mini-quiz-opt[data-idx="${questionObj.correctIndex}"]`);
        correctBtn?.classList.remove('opacity-70', 'bg-navy-800');
        correctBtn?.classList.add('bg-emerald-800/80', 'border-emerald-500', 'text-white');

        if (feedbackEl) {
          feedbackEl.className = 'mini-quiz-feedback mt-4 p-4 rounded-xl text-xs sm:text-sm bg-rose-950/60 border border-rose-500/50 text-rose-200 leading-relaxed';
          feedbackEl.innerHTML = `
            <strong class="block font-bold mb-1 text-rose-300">✕ Not quite right</strong>
            ${questionObj.explanation}
          `;
        }
      }

      feedbackEl?.classList.remove('hidden');

      if (progressBadge) {
        progressBadge.textContent = `Answered: ${answeredResults.size} / ${allQuizQuestions.length}`;
      }

      // When all practice questions in this module are answered, record score to Supabase & mark completed
      if (answeredResults.size === allQuizQuestions.length && !hasRecordedPracticeQuiz) {
        hasRecordedPracticeQuiz = true;
        const score = [...answeredResults.values()].filter(Boolean).length;
        if (progressBadge) {
          progressBadge.className = 'self-start sm:self-center px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-[11px] font-bold text-emerald-300';
          progressBadge.textContent = `Completed: ${score} / ${allQuizQuestions.length} Correct`;
        }

        state.recordQuizAttempt({
          quizType: 'module_practice',
          topic: topic.title,
          score,
          totalQuestions: allQuizQuestions.length
        });
        state.saveLearningProgress(topic.id, true, { force: true }).then(() => {
          syncToggleBtn();
          refreshLearnViewIfActive();
        });
      }
    });
  });
}
