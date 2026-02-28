/* ================================================================
   store/index.js — Zustand global state
   ================================================================ */
import { create } from 'zustand'
import { persist, devtools } from 'zustand/middleware'

/* ── App Store (non-persisted) ─────────────────────────────────── */
export const useAppStore = create(
  devtools((set, get) => ({
    /* Notifications */
    notifications: [],
    unreadCount: 0,
    addNotification: (n) => set(s => ({
      notifications: [{ ...n, id: Date.now(), read: false, time: new Date() }, ...s.notifications],
      unreadCount: s.unreadCount + 1,
    })),
    markAllRead: () => set(s => ({
      notifications: s.notifications.map(n => ({ ...n, read: true })),
      unreadCount: 0,
    })),
    clearNotifications: () => set({ notifications: [], unreadCount: 0 }),

    /* Global loading */
    globalLoading: false,
    setGlobalLoading: (v) => set({ globalLoading: v }),

    /* Modal */
    activeModal: null,
    modalData: null,
    openModal: (name, data = null) => set({ activeModal: name, modalData: data }),
    closeModal: () => set({ activeModal: null, modalData: null }),

    /* Search */
    searchQuery: '',
    searchResults: [],
    setSearchQuery: (q) => set({ searchQuery: q }),
    setSearchResults: (r) => set({ searchResults: r }),
  }))
)

/* ── Student Profile Store (persisted) ─────────────────────────── */
export const useStudentStore = create(
  persist(
    devtools((set, get) => ({
      profile: null,
      assessmentResults: null,
      roadmap: null,
      selectedStream: null,
      targetCareer: null,
      savedCareers: [],
      savedColleges: [],
      skillProgress: {},

      setProfile: (p) => set({ profile: p }),
      setAssessmentResults: (r) => set({ assessmentResults: r }),
      setRoadmap: (r) => set({ roadmap: r }),
      setSelectedStream: (s) => set({ selectedStream: s }),
      setTargetCareer: (c) => set({ targetCareer: c }),

      saveCareer: (career) => set(s => ({
        savedCareers: s.savedCareers.find(c => c.id === career.id)
          ? s.savedCareers.filter(c => c.id !== career.id)
          : [...s.savedCareers, career],
      })),

      saveCollege: (college) => set(s => ({
        savedColleges: s.savedColleges.find(c => c.id === college.id)
          ? s.savedColleges.filter(c => c.id !== college.id)
          : [...s.savedColleges, college],
      })),

      updateSkillProgress: (skillId, progress) => set(s => ({
        skillProgress: { ...s.skillProgress, [skillId]: progress },
      })),

      resetStudentStore: () => set({
        profile: null, assessmentResults: null, roadmap: null,
        selectedStream: null, targetCareer: null, savedCareers: [], savedColleges: [], skillProgress: {},
      }),
    })),
    { name: 'career-guidance-student', version: 1 }
  )
)

/* ── Assessment Store (persisted during test) ───────────────────── */
export const useAssessmentStore = create(
  persist(
    devtools((set) => ({
      currentTest: null,
      currentQuestion: 0,
      answers: {},
      startTime: null,
      timeLeft: 0,

      startTest: (test) => set({ currentTest: test, currentQuestion: 0, answers: {}, startTime: Date.now(), timeLeft: test.duration }),
      answerQuestion: (qId, answer) => set(s => ({ answers: { ...s.answers, [qId]: answer } })),
      nextQuestion: () => set(s => ({ currentQuestion: Math.min(s.currentQuestion + 1, (s.currentTest?.questions?.length || 1) - 1) })),
      prevQuestion: () => set(s => ({ currentQuestion: Math.max(s.currentQuestion - 1, 0) })),
      goToQuestion: (idx) => set({ currentQuestion: idx }),
      setTimeLeft: (t) => set({ timeLeft: t }),
      resetTest: () => set({ currentTest: null, currentQuestion: 0, answers: {}, startTime: null, timeLeft: 0 }),
    })),
    { name: 'career-guidance-assessment', version: 1 }
  )
)
