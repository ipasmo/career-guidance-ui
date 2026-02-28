import React from 'react'
import { Link } from 'react-router-dom'
import { ShieldOff, Home, LogIn } from 'lucide-react'
import { useAuth } from '@contexts/AuthContext'

export default function Unauthorized() {
  const { user } = useAuth()
  const dashboardPath = user ? `/${user.role.replace('_', '-')}/dashboard` : '/login'

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-red-50 flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShieldOff size={48} className="text-red-400" />
        </div>
        <h1 className="text-8xl font-extrabold text-red-100 leading-none mb-2">403</h1>
        <h2 className="text-2xl font-bold text-slate-800 mb-3">Access Denied</h2>
        <p className="text-slate-500 mb-8">You don't have permission to view this page. Please contact your administrator if you believe this is an error.</p>
        <div className="flex items-center justify-center gap-3">
          {user ? (
            <Link to={dashboardPath} className="btn-primary">
              <Home size={16} /> My Dashboard
            </Link>
          ) : (
            <Link to="/login" className="btn-primary">
              <LogIn size={16} /> Sign In
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
