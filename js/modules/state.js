/**
 * FinSmart Central State Management
 * Handles persistent storage, in-progress survey cache, user profile, auth session,
 * and empirical research dataset with Supabase Cloud synchronization.
 */

import { generateBaseResearchDataset } from '../data/sampleResearchData.js';
import { supabaseService } from './supabaseService.js';

const STORAGE_KEYS = {
  SURVEY_PROGRESS: 'finsmart_survey_progress_v1',
  USER_PROFILE: 'finsmart_user_profile_v1',
  RESEARCH_DATA: 'finsmart_research_data_v1',
  QUIZ_HISTORY: 'finsmart_quiz_history_v1',
  LEARNING_PROGRESS: 'finsmart_learning_progress_v1',
  ADMIN_AUTH: 'finsmart_admin_auth_v1'
};

class StateManager {
  constructor() {
    this.subscribers = [];
    this.init();
  }

  init() {
    // 1. Current Authenticated User (from Supabase or local session)
    this.currentUser = supabaseService.getSessionUser();

    // Clean up any legacy shared storage key to prevent cross-account contamination
    try {
      localStorage.removeItem('finsmart_user_profile_v1');
    } catch (e) {}

    // 2. In-progress survey state (scoped per user)
    const surveyKey = this.getUserSurveyProgressKey(this.currentUser);
    this.surveyProgress = this.loadFromStorage(surveyKey, {
      demographics: {
        age_group: this.currentUser?.demographics?.age_group || '',
        education: this.currentUser?.demographics?.education || '',
        occupation: this.currentUser?.demographics?.occupation || '',
        income_range: this.currentUser?.demographics?.income_range || '',
        location: this.currentUser?.demographics?.location || '',
        consent: false
      },
      currentStep: 0, // 0: Demographics, 1: Cat A, 2: Cat B, 3: Cat C, 4: Cat D, 5: Cat E
      answers: {}
    });

    // 3. User's saved diagnostic profile (scoped per user)
    const profileKey = this.getUserProfileKey(this.currentUser);
    this.userProfile = this.loadFromStorage(profileKey, null);

    // If active session on this device has no local survey profile yet, check Supabase Cloud
    if (this.currentUser?.email && !this.userProfile) {
      this.fetchCloudSurveyForCurrentUser(this.currentUser);
    }

    // 4. Research dataset
    let storedResearch = this.loadFromStorage(STORAGE_KEYS.RESEARCH_DATA, null);
    if (!storedResearch || !Array.isArray(storedResearch) || storedResearch.length === 0) {
      storedResearch = generateBaseResearchDataset(1420);
      this.saveToStorage(STORAGE_KEYS.RESEARCH_DATA, storedResearch);
    }
    this.researchData = storedResearch;

    // 5. Quiz state & persisted activity history (scoped per user)
    this.quizState = {
      currentIndex: 0,
      userAnswers: {}, // { [questionId]: { selectedIndex, isCorrect } }
      score: 0,
      isCompleted: false
    };
    this.quizHistory = this.loadFromStorage(this.getUserQuizHistoryKey(this.currentUser), []);
    this.learningProgress = this.loadFromStorage(this.getUserLearningProgressKey(this.currentUser), {});

    if (this.currentUser?.email) {
      this.fetchCloudActivityForCurrentUser(this.currentUser);
    }

    // 6. Active route
    this.currentRoute = window.location.hash ? window.location.hash.replace('#', '') : 'home';
  }

  loadFromStorage(key, defaultValue) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.warn(`Error loading ${key} from localStorage:`, e);
      return defaultValue;
    }
  }

  saveToStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn(`Error saving ${key} to localStorage:`, e);
    }
  }

  getUserProfileKey(user = this.currentUser) {
    if (user && user.email) {
      return `finsmart_user_profile_${user.email.toLowerCase().trim()}`;
    }
    if (user && user.id) {
      return `finsmart_user_profile_${user.id}`;
    }
    return 'finsmart_user_profile_guest';
  }

  getUserSurveyProgressKey(user = this.currentUser) {
    if (user && user.email) {
      return `finsmart_survey_progress_${user.email.toLowerCase().trim()}`;
    }
    return 'finsmart_survey_progress_guest';
  }

  getUserQuizHistoryKey(user = this.currentUser) {
    if (user && user.email) {
      return `${STORAGE_KEYS.QUIZ_HISTORY}_${user.email.toLowerCase().trim()}`;
    }
    if (user && user.id) {
      return `${STORAGE_KEYS.QUIZ_HISTORY}_${user.id}`;
    }
    return `${STORAGE_KEYS.QUIZ_HISTORY}_guest`;
  }

  getUserLearningProgressKey(user = this.currentUser) {
    if (user && user.email) {
      return `${STORAGE_KEYS.LEARNING_PROGRESS}_${user.email.toLowerCase().trim()}`;
    }
    if (user && user.id) {
      return `${STORAGE_KEYS.LEARNING_PROGRESS}_${user.id}`;
    }
    return `${STORAGE_KEYS.LEARNING_PROGRESS}_guest`;
  }

  // Auth state management: strictly isolates diagnostic assessment per account
  async setCurrentUser(user) {
    this.currentUser = user;
    if (user) {
      // 1. Load THIS specific user's saved diagnostic profile (isolated from any previous accounts)
      const profileKey = this.getUserProfileKey(user);
      this.userProfile = this.loadFromStorage(profileKey, null);

      // 2. Load THIS user's in-progress survey state
      const surveyKey = this.getUserSurveyProgressKey(user);
      this.surveyProgress = this.loadFromStorage(surveyKey, {
        demographics: {
          age_group: user.demographics?.age_group || '',
          education: user.demographics?.education || '',
          occupation: user.demographics?.occupation || '',
          income_range: user.demographics?.income_range || '',
          location: user.demographics?.location || '',
          consent: false
        },
        currentStep: 0,
        answers: {}
      });

      // 3. Load THIS user's quiz history & learning progress
      this.quizHistory = this.loadFromStorage(this.getUserQuizHistoryKey(user), []);
      this.learningProgress = this.loadFromStorage(this.getUserLearningProgressKey(user), {});

      // 4. Cross-device persistence: Fetch survey profile, quiz attempts & learning progress from Supabase Cloud
      if (user.email) {
        const tasks = [this.fetchCloudActivityForCurrentUser(user)];
        if (!this.userProfile) {
          tasks.push(this.fetchCloudSurveyForCurrentUser(user));
        }
        await Promise.all(tasks);
      }
    } else {
      // User logged out: clear active user profile, reset survey progress, and load guest activity
      this.userProfile = null;
      this.clearSurveyProgress();
      this.quizHistory = this.loadFromStorage(this.getUserQuizHistoryKey(null), []);
      this.learningProgress = this.loadFromStorage(this.getUserLearningProgressKey(null), {});
    }
    this.notify('auth');
    this.notify('profile');
    this.notify('survey');
    this.notify('quiz');
    this.notify('learning');
  }

  async fetchCloudSurveyForCurrentUser(user = this.currentUser) {
    if (!user || !user.email) return;
    try {
      const res = await supabaseService.fetchUserSurveyResponse(user.email);
      if (res.success && res.data) {
        const row = res.data;
        const profile = {
          id: row.id,
          demographics: {
            age_group: row.age_group || '18-24 years',
            education: row.education || 'Undergraduate Degree',
            occupation: row.occupation || 'Student',
            income_range: row.income_range || 'Under ₹2,50,000',
            location: row.location || 'Maharashtra',
            consent: true
          },
          categoryScores: {
            knowledge: Number(row.knowledge_score || 0),
            saving: Number(row.saving_score || 0),
            investing: Number(row.investment_score || 0),
            debt: Number(row.debt_score || 0),
            insurance: Number(row.insurance_score || 0)
          },
          overallScore: Number(row.overall_score || 0),
          literacyLevel: row.literacy_level || 'Developing',
          levelColor: row.overall_score >= 81 ? '#10B981' : row.overall_score >= 61 ? '#0284C7' : row.overall_score >= 41 ? '#F59E0B' : '#EF4444',
          levelDescription: row.overall_score >= 81 ? 
            'Outstanding financial acumen! You possess strong command over core economics, disciplined savings habits, diverse investments, and sound risk mitigation.' :
            row.overall_score >= 61 ? 
            'Solid financial understanding! You maintain good day-to-day money habits and basic investment awareness, with great opportunities to optimize risk and compounding.' :
            row.overall_score >= 41 ?
            'You understand key foundational principles, but certain areas such as long-term investing, debt reduction, or insurance coverage need reinforcement.' :
            'You are at the start of your financial literacy journey. Developing structured budgeting, debt caution, and basic compounding knowledge will unlock major improvements.',
          strengths: [
            Number(row.saving_score) >= 70 ? 'Saving & Emergency Funds' : null,
            Number(row.knowledge_score) >= 70 ? 'Financial Fundamentals' : null,
            Number(row.investment_score) >= 70 ? 'Investment Literacy' : null,
            Number(row.debt_score) >= 70 ? 'Debt Management' : null,
            Number(row.insurance_score) >= 70 ? 'Risk Protection' : null
          ].filter(Boolean),
          weaknesses: [
            Number(row.insurance_score) < 60 ? 'Risk & Insurance Planning' : null,
            Number(row.debt_score) < 60 ? 'Debt & Credit Management' : null,
            Number(row.investment_score) < 60 ? 'Compounding & Investing' : null,
            Number(row.saving_score) < 60 ? 'Emergency Buffer & Savings' : null,
            Number(row.knowledge_score) < 60 ? 'Economic Fundamentals' : null
          ].filter(Boolean),
          recommendations: [
            Number(row.saving_score) < 65 ? 'budgeting' : null,
            Number(row.investment_score) < 65 ? 'investing' : null,
            Number(row.debt_score) < 65 ? 'debt' : null,
            Number(row.insurance_score) < 65 ? 'insurance' : null
          ].filter(Boolean),
          answers: row.raw_answers || {},
          created_at: row.created_at
        };
        const profileKey = this.getUserProfileKey(user);
        this.userProfile = profile;
        this.saveToStorage(profileKey, profile);
        this.notify('profile');
        console.log(`Cloud survey retrieved from Supabase for ${user.email} (Score: ${profile.overallScore}%)`);
      }
    } catch (e) {
      console.warn('Auto cloud survey retrieval skipped:', e);
    }
  }

  // Survey methods
  updateSurveyDemographics(demographics) {
    this.surveyProgress.demographics = { ...this.surveyProgress.demographics, ...demographics };
    this.persistSurveyProgress();
    this.notify('survey');
  }

  setSurveyStep(step) {
    this.surveyProgress.currentStep = step;
    this.persistSurveyProgress();
    this.notify('survey');
  }

  recordAnswer(questionId, answer) {
    this.surveyProgress.answers[questionId] = answer;
    this.persistSurveyProgress();
    this.notify('survey');
  }

  setSurveyAnswer(questionId, answerIndex) {
    this.recordAnswer(questionId, answerIndex);
  }

  persistSurveyProgress() {
    const surveyKey = this.getUserSurveyProgressKey(this.currentUser);
    this.saveToStorage(surveyKey, this.surveyProgress);
  }

  clearSurveyProgress() {
    this.surveyProgress = {
      demographics: {
        age_group: this.currentUser?.demographics?.age_group || '',
        education: this.currentUser?.demographics?.education || '',
        occupation: this.currentUser?.demographics?.occupation || '',
        income_range: this.currentUser?.demographics?.income_range || '',
        location: this.currentUser?.demographics?.location || '',
        consent: false
      },
      currentStep: 0,
      answers: {}
    };
    try {
      const surveyKey = this.getUserSurveyProgressKey(this.currentUser);
      localStorage.removeItem(surveyKey);
      localStorage.removeItem('finsmart_survey_progress_guest');
      localStorage.removeItem(STORAGE_KEYS.SURVEY_PROGRESS);
    } catch (e) {}
    this.notify('survey');
  }

  // User Profile
  async saveUserProfile(profile) {
    this.userProfile = profile;
    const profileKey = this.getUserProfileKey(this.currentUser);
    this.saveToStorage(profileKey, profile);

    const userEmail = (this.currentUser?.email || '').toLowerCase().trim();
    const demographics = profile.demographics || {};
    const ageGroup = (demographics.age_group || '').trim() || '18-24 years';
    const education = (demographics.education || '').trim() || 'Undergraduate Degree';
    const occupation = (demographics.occupation || '').trim() || 'Student';
    const incomeRange = (demographics.income_range || '').trim() || 'Under ₹2,50,000';
    const location = (demographics.location || '').trim() || 'Maharashtra';

    const scores = profile.categoryScores || {};
    const knowledgeScore = Number(scores.knowledge ?? 0);
    const savingScore = Number(scores.saving ?? 0);
    const investmentScore = Number(scores.investing ?? scores.investment ?? 0);
    const debtScore = Number(scores.debt ?? 0);
    const insuranceScore = Number(scores.insurance ?? 0);
    const overallScore = Number(profile.overallScore ?? 0);

    let literacyLevel = profile.literacyLevel || 'Developing';
    if (!['Beginner', 'Developing', 'Good', 'Excellent'].includes(literacyLevel)) {
      if (overallScore >= 81) literacyLevel = 'Excellent';
      else if (overallScore >= 61) literacyLevel = 'Good';
      else if (overallScore >= 41) literacyLevel = 'Developing';
      else literacyLevel = 'Beginner';
    }

    const record = {
      id: `user_${Date.now()}`,
      user_id: null,
      email: userEmail,
      session_id: userEmail || `guest_${Date.now()}`,
      age_group: ageGroup,
      education: education,
      occupation: occupation,
      income_range: incomeRange,
      location: location,
      knowledge_score: knowledgeScore,
      saving_score: savingScore,
      investment_score: investmentScore,
      debt_score: debtScore,
      insurance_score: insuranceScore,
      overall_score: overallScore,
      literacy_level: literacyLevel,
      budgets_regularly: Boolean(scores.saving >= 50),
      saves_regularly: Boolean(scores.saving >= 50),
      invests: Boolean(scores.investing >= 50),
      has_emergency_fund: Boolean(scores.saving >= 65),
      has_insurance: Boolean(scores.insurance >= 60),
      raw_answers: profile.answers || {},
      created_at: new Date().toISOString()
    };

    // Also add to anonymized research dataset locally
    this.addAnonymizedResearchRecord(record);

    // Sync to Supabase Cloud Database immediately via direct native fetch
    let cloudRes = null;
    try {
      cloudRes = await supabaseService.saveSurveyResponse(record);
      if (cloudRes?.isCloud) {
        console.log('✅ Survey successfully pushed to Supabase PostgreSQL database in real time!');
      }
    } catch (e) {
      console.warn('Supabase automatic sync skipped:', e);
    }

    this.notify('profile');
    return cloudRes;
  }

  async fetchCloudActivityForCurrentUser(user = this.currentUser) {
    if (!user || !user.email) return;

    try {
      const [quizRes, learnRes] = await Promise.all([
        supabaseService.fetchQuizAttempts(user, 50),
        supabaseService.fetchLearningProgress(user)
      ]);

      if (quizRes?.success && Array.isArray(quizRes.data)) {
        const localUnsynced = (this.quizHistory || []).filter(item =>
          String(item.id || '').startsWith('local_') &&
          !quizRes.data.some(c =>
            c.quiz_topic === item.quiz_topic &&
            c.quiz_type === item.quiz_type &&
            Number(c.score) === Number(item.score) &&
            c.completed_at === item.completed_at
          )
        );
        this.quizHistory = [...localUnsynced, ...quizRes.data];
        this.saveToStorage(this.getUserQuizHistoryKey(user), this.quizHistory);
        this.notify('quiz');
      }

      if (learnRes?.success && Array.isArray(learnRes.data)) {
        const merged = { ...(this.learningProgress || {}) };
        for (const row of learnRes.data) {
          if (!row?.topic_id) continue;
          const existing = merged[row.topic_id];
          merged[row.topic_id] = {
            id: row.id,
            topic_id: row.topic_id,
            completed: Boolean(row.completed || existing?.completed),
            last_accessed_at: row.last_accessed_at || existing?.last_accessed_at || new Date().toISOString()
          };
        }
        this.learningProgress = merged;
        this.saveToStorage(this.getUserLearningProgressKey(user), this.learningProgress);
        this.notify('learning');
      }
    } catch (e) {
      console.warn('Cloud quiz/learning sync skipped:', e);
    }
  }

  async recordQuizAttempt({ quizType = 'standard', topic = 'General Financial Literacy', score, totalQuestions }) {
    const safeTotal = Math.max(1, Math.round(Number(totalQuestions || 1)));
    const safeScore = Math.max(0, Math.min(safeTotal, Math.round(Number(score || 0))));
    const timestamp = new Date().toISOString();
    const tempId = `local_quiz_${Date.now()}`;

    const localRecord = {
      id: tempId,
      quiz_type: quizType,
      quiz_topic: topic,
      score: safeScore,
      total_questions: safeTotal,
      percentage: Number(((safeScore / safeTotal) * 100).toFixed(2)),
      completed_at: timestamp
    };

    const historyKey = this.getUserQuizHistoryKey(this.currentUser);
    this.quizHistory = [localRecord, ...(this.quizHistory || [])].slice(0, 100);
    this.saveToStorage(historyKey, this.quizHistory);
    this.notify('quiz');

    let cloudRes = null;
    try {
      cloudRes = await supabaseService.saveQuizAttempt(
        { quizType, topic, score: safeScore, totalQuestions: safeTotal, completed_at: timestamp },
        this.currentUser
      );
      if (cloudRes?.isCloud && cloudRes?.data) {
        this.quizHistory = this.quizHistory.map(item =>
          item.id === tempId ? cloudRes.data : item
        );
        this.saveToStorage(historyKey, this.quizHistory);
        this.notify('quiz');
      }
    } catch (e) {
      console.warn('Supabase quiz attempt sync skipped:', e);
    }

    return cloudRes;
  }

  async saveLearningProgress(topicId, completed = true, { force = false } = {}) {
    if (!topicId) return null;

    const existing = this.learningProgress?.[topicId];
    const finalCompleted = force ? Boolean(completed) : Boolean(completed || existing?.completed);
    const nowIso = new Date().toISOString();

    const updatedEntry = {
      ...(existing || {}),
      topic_id: topicId,
      completed: finalCompleted,
      last_accessed_at: nowIso
    };

    this.learningProgress = {
      ...(this.learningProgress || {}),
      [topicId]: updatedEntry
    };

    const progressKey = this.getUserLearningProgressKey(this.currentUser);
    this.saveToStorage(progressKey, this.learningProgress);
    this.notify('learning');

    let cloudRes = null;
    try {
      cloudRes = await supabaseService.saveLearningProgress({
        topicId,
        completed: finalCompleted,
        user: this.currentUser
      });
      if (cloudRes?.isCloud && cloudRes?.data) {
        this.learningProgress[topicId] = {
          ...updatedEntry,
          id: cloudRes.data.id,
          last_accessed_at: cloudRes.data.last_accessed_at || nowIso
        };
        this.saveToStorage(progressKey, this.learningProgress);
      }
    } catch (e) {
      console.warn('Supabase learning progress sync skipped:', e);
    }

    return cloudRes;
  }

  getCompletedTopicsCount() {
    return Object.values(this.learningProgress || {}).filter(entry => entry && entry.completed).length;
  }

  addAnonymizedResearchRecord(record) {
    this.researchData.unshift(record);
    this.saveToStorage(STORAGE_KEYS.RESEARCH_DATA, this.researchData);
    this.notify('research');
  }

  resetResearchData() {
    this.researchData = generateBaseResearchDataset(1420);
    this.saveToStorage(STORAGE_KEYS.RESEARCH_DATA, this.researchData);
    this.notify('research');
  }

  // Subscriber pattern
  subscribe(callback) {
    this.subscribers.push(callback);
    return () => {
      this.subscribers = this.subscribers.filter(cb => cb !== callback);
    };
  }

  notify(event) {
    for (const cb of this.subscribers) {
      try {
        cb(event, this);
      } catch (e) {
        console.error('Error in state subscriber:', e);
      }
    }
  }
}

export const state = new StateManager();
