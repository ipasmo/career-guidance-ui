/* ================================================================
   assessmentService — Psychometric & Aptitude Test APIs
   ================================================================ */
import apiClient from './apiClient'

export const assessmentService = {
  /* ── Tests ─────────────────────────────────────────────────── */
  getAvailableTests: () => apiClient.get('/assessments/tests'),
  getTest: (testId) => apiClient.get(`/assessments/tests/${testId}`),
  startTest: (testId) => apiClient.post(`/assessments/tests/${testId}/start`),
  submitTest: (testId, answers) => apiClient.post(`/assessments/tests/${testId}/submit`, { answers }),
  getTestResult: (testId) => apiClient.get(`/assessments/tests/${testId}/result`),

  /* ── User Results ─────────────────────────────────────────── */
  getMyResults: () => apiClient.get('/assessments/my-results'),
  getMyResultById: (resultId) => apiClient.get(`/assessments/results/${resultId}`),
  getMyLatestResult: () => apiClient.get('/assessments/my-results/latest'),

  /* ── Psychometric ─────────────────────────────────────────── */
  getPsychometricTest: () => apiClient.get('/assessments/psychometric'),
  submitPsychometric: (data) => apiClient.post('/assessments/psychometric/submit', data),

  /* ── Aptitude ─────────────────────────────────────────────── */
  getAptitudeTest: () => apiClient.get('/assessments/aptitude'),
  submitAptitude: (data) => apiClient.post('/assessments/aptitude/submit', data),

  /* ── Interest Inventory ───────────────────────────────────── */
  getInterestInventory: () => apiClient.get('/assessments/interest-inventory'),
  submitInterestInventory: (data) => apiClient.post('/assessments/interest-inventory/submit', data),

  /* ── Reports ─────────────────────────────────────────────── */
  downloadReport: (resultId) => apiClient.get(`/assessments/results/${resultId}/report`, { responseType: 'blob' }),
  shareReport: (resultId, email) => apiClient.post(`/assessments/results/${resultId}/share`, { email }),
}
