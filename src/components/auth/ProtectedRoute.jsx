/* ================================================================
   ProtectedRoute — RBAC Guard
   ================================================================ */
import React from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@contexts/AuthContext'
import AppLoader from '@components/common/AppLoader'
import AppLayout from '@components/layout/AppLayout'

export default function ProtectedRoute({ allowedRoles = [] }) {
  const { isAuthenticated, isLoading, user } = useAuth()
  const location = useLocation()

  if (isLoading) return <AppLoader />

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/unauthorized" replace />
  }

  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  )
}
