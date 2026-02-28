/* ================================================================
   careerService — Career data & exploration APIs
   ================================================================ */
import apiClient from './apiClient'

export const careerService = {
  /* ── Careers ─────────────────────────────────────────────── */
  getAllCareers: (params) => apiClient.get('/careers', { params }),
  getCareer: (id) => apiClient.get(`/careers/${id}`),
  searchCareers: (query, filters) => apiClient.post('/careers/search', { query, ...filters }),
  getFeaturedCareers: () => apiClient.get('/careers/featured'),
  getTrendingCareers: () => apiClient.get('/careers/trending'),

  /* ── Streams ─────────────────────────────────────────────── */
  getStreams: () => apiClient.get('/streams'),
  getStream: (id) => apiClient.get(`/streams/${id}`),
  getStreamSubjects: (streamId) => apiClient.get(`/streams/${streamId}/subjects`),

  /* ── Degrees ─────────────────────────────────────────────── */
  getDegrees: (params) => apiClient.get('/degrees', { params }),
  getDegree: (id) => apiClient.get(`/degrees/${id}`),
  getDegreesByStream: (streamId) => apiClient.get(`/degrees?stream_id=${streamId}`),
  getSpecializations: (degreeId) => apiClient.get(`/degrees/${degreeId}/specializations`),

  /* ── Post Graduation ─────────────────────────────────────── */
  getPGPrograms: (params) => apiClient.get('/pg-programs', { params }),
  getPGProgram: (id) => apiClient.get(`/pg-programs/${id}`),

  /* ── PhD ─────────────────────────────────────────────────── */
  getPhDPrograms: (params) => apiClient.get('/phd-programs', { params }),

  /* ── Entrance Exams ──────────────────────────────────────── */
  getEntranceExams: (params) => apiClient.get('/entrance-exams', { params }),
  getUpcomingExams: () => apiClient.get('/entrance-exams/upcoming'),

  /* ── Institutions ────────────────────────────────────────── */
  getInstitutions: (params) => apiClient.get('/institutions', { params }),
  getInstitution: (id) => apiClient.get(`/institutions/${id}`),
  searchInstitutions: (query) => apiClient.get(`/institutions/search?q=${query}`),

  /* ── Jobs & Internships ──────────────────────────────────── */
  getJobs: (params) => apiClient.get('/jobs', { params }),
  getJob: (id) => apiClient.get(`/jobs/${id}`),
  getInternships: (params) => apiClient.get('/internships', { params }),
  applyJob: (jobId, data) => apiClient.post(`/jobs/${jobId}/apply`, data),
  applyInternship: (id, data) => apiClient.post(`/internships/${id}/apply`, data),

  /* ── Skills ──────────────────────────────────────────────── */
  getAllSkills: () => apiClient.get('/skills'),
  getSkillsByCareer: (careerId) => apiClient.get(`/careers/${careerId}/skills`),

  /* ── Roadmap ─────────────────────────────────────────────── */
  getRoadmap: (userId) => apiClient.get(`/roadmaps/user/${userId}`),
  generateRoadmap: (data) => apiClient.post('/roadmaps/generate', data),
  updateRoadmapStep: (roadmapId, stepId, data) => apiClient.patch(`/roadmaps/${roadmapId}/steps/${stepId}`, data),
}
