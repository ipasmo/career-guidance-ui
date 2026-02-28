/* ================================================================
   aiService — AI Recommendation Engine API
   ================================================================ */
import apiClient from './apiClient'

export const aiService = {
  /* ── Career Recommendations ───────────────────────────────── */
  getRecommendations: (profileData) =>
    apiClient.post('/ai/recommend', profileData),

  getStreamRecommendations: (data) =>
    apiClient.post('/ai/recommend/stream', data),

  getDegreeRecommendations: (data) =>
    apiClient.post('/ai/recommend/degree', data),

  getPGRecommendations: (data) =>
    apiClient.post('/ai/recommend/postgraduate', data),

  getCareerMatches: (data) =>
    apiClient.post('/ai/recommend/careers', data),

  /* ── Skill Gap Analysis ───────────────────────────────────── */
  analyzeSkillGap: (userId, targetCareer) =>
    apiClient.post('/ai/skill-gap', { user_id: userId, target_career: targetCareer }),

  /* ── AI Advisor Chat ─────────────────────────────────────── */
  sendMessage: (message, context) =>
    apiClient.post('/ai/advisor/chat', { message, context }),

  getChatHistory: (sessionId) =>
    apiClient.get(`/ai/advisor/chat/${sessionId}`),

  /* ── Roadmap Generation ───────────────────────────────────── */
  generatePersonalizedRoadmap: (data) =>
    apiClient.post('/ai/roadmap/generate', data),

  /* ── Insights ────────────────────────────────────────────── */
  getCareerInsights: (careerId) =>
    apiClient.get(`/ai/insights/career/${careerId}`),

  getMarketTrends: (field) =>
    apiClient.get(`/ai/insights/trends?field=${field}`),

  getSalaryInsights: (role, location) =>
    apiClient.get(`/ai/insights/salary?role=${role}&location=${location}`),
}

/* ================================================================
   LOCAL AI — Client-side matching algorithm
   (fallback / offline support)
   ================================================================ */

/**
 * Weighted Scoring System for Career Match
 *
 * Total weight = 100
 * - Psychometric fit:       25
 * - Aptitude score:         20
 * - Academic performance:   20
 * - Interest alignment:     15
 * - Location preference:    10
 * - Budget compatibility:    5
 * - Career demand/trends:    5
 *
 * Formula:
 *   matchScore = Σ (weight_i × normalizedScore_i) / 100
 */

const WEIGHTS = {
  psychometric:   0.25,
  aptitude:       0.20,
  academic:       0.20,
  interest:       0.15,
  location:       0.10,
  budget:         0.05,
  marketDemand:   0.05,
}

/**
 * Normalize a score to [0, 1]
 */
const normalize = (score, min = 0, max = 100) => (score - min) / (max - min)

/**
 * Calculate career match score for a student profile
 * @param {Object} profile - Student profile data
 * @param {Object} career  - Career data with requirements
 * @returns {number} Match percentage 0-100
 */
export const calculateCareerMatch = (profile, career) => {
  try {
    /* Psychometric fit — compare personality to career personality requirements */
    const psychScore = computePersonalityFit(profile.psychometricScores, career.personalityFit)

    /* Aptitude score alignment */
    const aptScore = normalize(profile.aptitudeScore || 50)

    /* Academic performance in relevant subjects */
    const acadScore = computeAcademicRelevance(profile.subjectScores, career.requiredSubjects)

    /* Interest alignment — top interests vs career interests */
    const interestScore = computeInterestAlignment(profile.interests, career.interests)

    /* Location preference */
    const locationScore = profile.preferredLocations?.includes(career.primaryLocation) ? 1 : 0.5

    /* Budget compatibility */
    const budgetScore = profile.budget >= career.minBudget ? 1 : profile.budget / career.minBudget

    /* Market demand (provided by backend, normalize 0-10 → 0-1) */
    const marketScore = normalize(career.marketDemandScore || 5, 0, 10)

    const matchScore = (
      WEIGHTS.psychometric * psychScore +
      WEIGHTS.aptitude     * aptScore +
      WEIGHTS.academic     * acadScore +
      WEIGHTS.interest     * interestScore +
      WEIGHTS.location     * locationScore +
      WEIGHTS.budget       * budgetScore +
      WEIGHTS.marketDemand * marketScore
    ) * 100

    return Math.round(Math.min(100, Math.max(0, matchScore)))
  } catch {
    return 0
  }
}

const computePersonalityFit = (scores = {}, requirements = {}) => {
  const keys = Object.keys(requirements)
  if (!keys.length) return 0.5
  const total = keys.reduce((sum, key) => {
    const diff = Math.abs((scores[key] || 50) - requirements[key]) / 100
    return sum + (1 - diff)
  }, 0)
  return total / keys.length
}

const computeAcademicRelevance = (subjectScores = {}, required = []) => {
  if (!required.length) return 0.7
  const scores = required.map(subj => normalize(subjectScores[subj] || 50))
  return scores.reduce((a, b) => a + b, 0) / scores.length
}

const computeInterestAlignment = (userInterests = [], careerInterests = []) => {
  if (!careerInterests.length) return 0.5
  const matches = userInterests.filter(i => careerInterests.includes(i)).length
  return matches / Math.max(careerInterests.length, 1)
}

/**
 * Generate a roadmap timeline from current grade to target career
 */
export const generateRoadmapTimeline = (currentGrade, targetCareer, profile) => {
  const phases = []

  // Phase 1: Stream Selection (if in 10th grade)
  if (currentGrade <= 10) {
    phases.push({
      phase: 1,
      title: 'Stream Selection (Grade 11-12)',
      duration: '2 years',
      actions: [
        `Choose ${targetCareer.recommendedStream} stream`,
        'Select relevant subjects',
        'Prepare for entrance exams',
      ],
      milestones: ['Board Exams', 'Entrance Exam Registration'],
    })
  }

  // Phase 2: Undergraduate
  phases.push({
    phase: 2,
    title: `Pursue ${targetCareer.recommendedDegree}`,
    duration: `${targetCareer.degreeDuration || 4} years`,
    actions: [
      'Apply to top colleges',
      'Develop core skills',
      'Internships & projects',
    ],
    milestones: ['Admission', 'First internship', 'Final year project', 'Graduation'],
  })

  // Phase 3: Post Graduation (if required)
  if (targetCareer.pgRequired) {
    phases.push({
      phase: 3,
      title: `Post Graduation — ${targetCareer.recommendedPG}`,
      duration: '2 years',
      actions: ['Clear entrance exams (CAT/GATE/GRE)', 'Specialization coursework', 'Research/thesis'],
      milestones: ['PG Admission', 'PG Completion'],
    })
  }

  // Phase 4: Career Entry
  phases.push({
    phase: phases.length + 1,
    title: 'Career Entry',
    duration: '1-2 years',
    actions: [
      'Apply for entry-level positions',
      'Build professional network',
      'Obtain certifications',
    ],
    milestones: ['First job offer', '1-year work experience'],
  })

  return phases
}
