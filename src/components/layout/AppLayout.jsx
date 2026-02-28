/* ================================================================
   AppLayout — Main shell with responsive Sidebar + Header
   ================================================================ */
import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useTheme } from '@contexts/ThemeContext'
import { useAuth }  from '@contexts/AuthContext'
import Sidebar from './Sidebar'
import Header  from './Header'

export default function AppLayout({ children }) {
  const { sidebarOpen, setSidebarOpen } = useTheme()
  const { user } = useAuth()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  /* Close mobile sidebar on route change */
  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  /* Close mobile sidebar on large screens */
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* ── Mobile Overlay ─────────────────────────────────────── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ── Sidebar ────────────────────────────────────────────── */}
      <div className={`
        fixed inset-y-0 left-0 z-40 flex flex-col
        transition-transform duration-300 ease-in-out
        lg:relative lg:translate-x-0
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        ${sidebarOpen ? 'w-64' : 'w-20'}
      `}>
        <Sidebar
          collapsed={!sidebarOpen}
          onCollapse={() => setSidebarOpen(!sidebarOpen)}
          userRole={user?.role}
        />
      </div>

      {/* ── Main Area ──────────────────────────────────────────── */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Header onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 sm:p-6 lg:p-8 max-w-screen-2xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
