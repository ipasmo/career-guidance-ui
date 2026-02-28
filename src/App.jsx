/* ============================================================
   CareerPath AI — App Root
   Google Maps for Academic & Career Journey
   ============================================================ */
import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from '@contexts/AuthContext'
import { ThemeProvider } from '@contexts/ThemeContext'
import { LanguageProvider } from '@contexts/LanguageContext'
import ProtectedRoute from '@components/auth/ProtectedRoute'
import AppLoader from '@components/common/AppLoader'

/* ── Lazy-loaded pages ─────────────────────────────────────── */
const LandingPage      = lazy(() => import('@pages/Landing'))
const LoginPage        = lazy(() => import('@pages/auth/Login'))
const RegisterPage     = lazy(() => import('@pages/auth/Register'))
const ForgotPassword   = lazy(() => import('@pages/auth/ForgotPassword'))
const ResetPassword    = lazy(() => import('@pages/auth/ResetPassword'))

// Student
const StudentDashboard   = lazy(() => import('@pages/student/Dashboard'))
const StudentAssessment  = lazy(() => import('@pages/student/Assessment'))
const StudentRoadmap     = lazy(() => import('@pages/student/Roadmap'))
const CareerExplorer     = lazy(() => import('@pages/student/CareerExplorer'))
const StreamSelector     = lazy(() => import('@pages/student/StreamSelector'))
const CollegeExplorer    = lazy(() => import('@pages/student/CollegeExplorer'))
const EntranceExams      = lazy(() => import('@pages/student/EntranceExams'))
const MyProfile          = lazy(() => import('@pages/student/Profile'))
const AIAdvisor          = lazy(() => import('@pages/student/AIAdvisor'))
const SkillTracker       = lazy(() => import('@pages/student/SkillTracker'))

// Parent
const ParentDashboard  = lazy(() => import('@pages/parent/Dashboard'))
const ParentProgress   = lazy(() => import('@pages/parent/Progress'))

// Counselor
const CounselorDashboard = lazy(() => import('@pages/counselor/Dashboard'))
const CounselorStudents  = lazy(() => import('@pages/counselor/Students'))
const CounselorSessions  = lazy(() => import('@pages/counselor/Sessions'))
const CounselorReports   = lazy(() => import('@pages/counselor/Reports'))

// Admin
const AdminDashboard   = lazy(() => import('@pages/admin/Dashboard'))
const AdminUsers       = lazy(() => import('@pages/admin/Users'))
const AdminInstitutions = lazy(() => import('@pages/admin/Institutions'))
const AdminContent     = lazy(() => import('@pages/admin/Content'))
const AdminAnalytics   = lazy(() => import('@pages/admin/Analytics'))
const AdminSettings    = lazy(() => import('@pages/admin/Settings'))

// Employer
const EmployerDashboard = lazy(() => import('@pages/employer/Dashboard'))
const JobListings       = lazy(() => import('@pages/employer/JobListings'))
const InternshipManager = lazy(() => import('@pages/employer/Internships'))

// Shared
const NotFound         = lazy(() => import('@pages/NotFound'))
const Unauthorized     = lazy(() => import('@pages/Unauthorized'))

/* ── React Query Client ─────────────────────────────────────── */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime:    1000 * 60 * 5, // 5 minutes
      cacheTime:    1000 * 60 * 30,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
})

/* ── App ─────────────────────────────────────────────────────── */
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <ThemeProvider>
            <LanguageProvider>
              <Suspense fallback={<AppLoader />}>
                <Routes>
                  {/* Public */}
                  <Route path="/"              element={<LandingPage />} />
                  <Route path="/login"         element={<LoginPage />} />
                  <Route path="/register"      element={<RegisterPage />} />
                  <Route path="/forgot-password" element={<ForgotPassword />} />
                  <Route path="/reset-password"  element={<ResetPassword />} />
                  <Route path="/unauthorized"    element={<Unauthorized />} />

                  {/* ── Student Routes ── */}
                  <Route element={<ProtectedRoute allowedRoles={['student']} />}>
                    <Route path="/student">
                      <Route index element={<Navigate to="dashboard" replace />} />
                      <Route path="dashboard"     element={<StudentDashboard />} />
                      <Route path="assessment"    element={<StudentAssessment />} />
                      <Route path="roadmap"       element={<StudentRoadmap />} />
                      <Route path="career-explorer" element={<CareerExplorer />} />
                      <Route path="stream-selector" element={<StreamSelector />} />
                      <Route path="colleges"      element={<CollegeExplorer />} />
                      <Route path="entrance-exams" element={<EntranceExams />} />
                      <Route path="ai-advisor"    element={<AIAdvisor />} />
                      <Route path="skills"        element={<SkillTracker />} />
                      <Route path="profile"       element={<MyProfile />} />
                    </Route>
                  </Route>

                  {/* ── Parent Routes ── */}
                  <Route element={<ProtectedRoute allowedRoles={['parent']} />}>
                    <Route path="/parent">
                      <Route index element={<Navigate to="dashboard" replace />} />
                      <Route path="dashboard" element={<ParentDashboard />} />
                      <Route path="progress"  element={<ParentProgress />} />
                    </Route>
                  </Route>

                  {/* ── Counselor Routes ── */}
                  <Route element={<ProtectedRoute allowedRoles={['counselor']} />}>
                    <Route path="/counselor">
                      <Route index element={<Navigate to="dashboard" replace />} />
                      <Route path="dashboard" element={<CounselorDashboard />} />
                      <Route path="students"  element={<CounselorStudents />} />
                      <Route path="sessions"  element={<CounselorSessions />} />
                      <Route path="reports"   element={<CounselorReports />} />
                    </Route>
                  </Route>

                  {/* ── Admin Routes ── */}
                  <Route element={<ProtectedRoute allowedRoles={['admin', 'super_admin']} />}>
                    <Route path="/admin">
                      <Route index element={<Navigate to="dashboard" replace />} />
                      <Route path="dashboard"    element={<AdminDashboard />} />
                      <Route path="users"        element={<AdminUsers />} />
                      <Route path="institutions" element={<AdminInstitutions />} />
                      <Route path="content"      element={<AdminContent />} />
                      <Route path="analytics"    element={<AdminAnalytics />} />
                      <Route path="settings"     element={<AdminSettings />} />
                    </Route>
                  </Route>

                  {/* ── Employer Routes ── */}
                  <Route element={<ProtectedRoute allowedRoles={['employer']} />}>
                    <Route path="/employer">
                      <Route index element={<Navigate to="dashboard" replace />} />
                      <Route path="dashboard"    element={<EmployerDashboard />} />
                      <Route path="jobs"         element={<JobListings />} />
                      <Route path="internships"  element={<InternshipManager />} />
                    </Route>
                  </Route>

                  {/* 404 */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>

              <Toaster
                position="top-right"
                toastOptions={{
                  duration: 4000,
                  style: { background: '#1e293b', color: '#f1f5f9', borderRadius: '12px', fontSize: '14px' },
                  success: { iconTheme: { primary: '#22c55e', secondary: '#fff' } },
                  error:   { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
                }}
              />
            </LanguageProvider>
          </ThemeProvider>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  )
}
