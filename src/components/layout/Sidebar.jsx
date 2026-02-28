/* ================================================================
   Sidebar — Role-aware navigation
   ================================================================ */
import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '@contexts/AuthContext'
import { cn } from '@utils/helpers'
import {
  LayoutDashboard, Brain, Map, Compass, GraduationCap,
  BookOpen, Briefcase, Users, Building2, BarChart3,
  Settings, LogOut, ChevronLeft, ChevronRight,
  ClipboardList, MessageSquare, Star, FileText,
  UserCheck, TrendingUp, Database
} from 'lucide-react'

/* ── Nav config by role ─────────────────────────────────────────── */
const NAV_CONFIG = {
  student: [
    { section: 'My Journey', items: [
      { to: '/student/dashboard',     icon: LayoutDashboard, label: 'Dashboard' },
      { to: '/student/roadmap',       icon: Map,             label: 'My Roadmap' },
      { to: '/student/assessment',    icon: Brain,           label: 'Assessment' },
      { to: '/student/stream-selector', icon: BookOpen,      label: 'Stream Selector' },
    ]},
    { section: 'Explore', items: [
      { to: '/student/career-explorer', icon: Compass,       label: 'Career Explorer' },
      { to: '/student/colleges',       icon: Building2,      label: 'Colleges' },
      { to: '/student/entrance-exams', icon: ClipboardList,  label: 'Entrance Exams' },
      { to: '/student/skills',         icon: Star,           label: 'Skill Tracker' },
    ]},
    { section: 'AI Tools', items: [
      { to: '/student/ai-advisor',     icon: MessageSquare,  label: 'AI Advisor' },
    ]},
    { section: 'Account', items: [
      { to: '/student/profile',        icon: UserCheck,      label: 'Profile' },
    ]},
  ],
  parent: [
    { section: 'Overview', items: [
      { to: '/parent/dashboard',  icon: LayoutDashboard, label: 'Dashboard' },
      { to: '/parent/progress',   icon: TrendingUp,      label: "Child's Progress" },
    ]},
  ],
  counselor: [
    { section: 'Counselor', items: [
      { to: '/counselor/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { to: '/counselor/students',  icon: Users,           label: 'My Students' },
      { to: '/counselor/sessions',  icon: MessageSquare,   label: 'Sessions' },
      { to: '/counselor/reports',   icon: FileText,        label: 'Reports' },
    ]},
  ],
  admin: [
    { section: 'Administration', items: [
      { to: '/admin/dashboard',    icon: LayoutDashboard, label: 'Dashboard' },
      { to: '/admin/users',        icon: Users,           label: 'Users' },
      { to: '/admin/institutions', icon: Building2,       label: 'Institutions' },
      { to: '/admin/content',      icon: Database,        label: 'Content' },
      { to: '/admin/analytics',    icon: BarChart3,       label: 'Analytics' },
      { to: '/admin/settings',     icon: Settings,        label: 'Settings' },
    ]},
  ],
  super_admin: [
    { section: 'Administration', items: [
      { to: '/admin/dashboard',    icon: LayoutDashboard, label: 'Dashboard' },
      { to: '/admin/users',        icon: Users,           label: 'Users' },
      { to: '/admin/institutions', icon: Building2,       label: 'Institutions' },
      { to: '/admin/content',      icon: Database,        label: 'Content' },
      { to: '/admin/analytics',    icon: BarChart3,       label: 'Analytics' },
      { to: '/admin/settings',     icon: Settings,        label: 'Settings' },
    ]},
  ],
  employer: [
    { section: 'Recruitment', items: [
      { to: '/employer/dashboard',   icon: LayoutDashboard, label: 'Dashboard' },
      { to: '/employer/jobs',        icon: Briefcase,       label: 'Job Listings' },
      { to: '/employer/internships', icon: GraduationCap,   label: 'Internships' },
    ]},
  ],
}

/* ── Sidebar Component ─────────────────────────────────────────── */
export default function Sidebar({ collapsed, onCollapse, userRole = 'student' }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const navGroups = NAV_CONFIG[userRole] || NAV_CONFIG.student

  return (
    <aside className={cn(
      'h-full bg-white border-r border-slate-100 flex flex-col transition-all duration-300',
      collapsed ? 'w-20' : 'w-64'
    )}>
      {/* ── Logo ──────────────────────────────────────────────── */}
      <div className="h-16 flex items-center px-4 border-b border-slate-100 flex-shrink-0">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center flex-shrink-0 shadow-sm">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 8v8l10 6 10-6V8L12 2z"/>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v14M2 8l10 4 10-4"/>
          </svg>
        </div>
        {!collapsed && (
          <div className="ml-3 min-w-0">
            <p className="text-sm font-display font-bold text-primary-700 truncate">CareerPath AI</p>
            <p className="text-[10px] text-slate-400 truncate">Academic Journey Engine</p>
          </div>
        )}
      </div>

      {/* ── Navigation ────────────────────────────────────────── */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-6">
        {navGroups.map((group) => (
          <div key={group.section}>
            {!collapsed && (
              <p className="px-3 mb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                {group.section}
              </p>
            )}
            <ul className="space-y-0.5">
              {group.items.map(({ to, icon: Icon, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className={({ isActive }) => cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
                      isActive
                        ? 'bg-primary-50 text-primary-700 font-semibold'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                      collapsed && 'justify-center px-2'
                    )}
                    title={collapsed ? label : undefined}
                  >
                    <Icon size={18} className="flex-shrink-0" />
                    {!collapsed && <span className="truncate">{label}</span>}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* ── User + Collapse ────────────────────────────────────── */}
      <div className="border-t border-slate-100 p-3 space-y-2 flex-shrink-0">
        {/* User card */}
        {!collapsed && (
          <div
            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors"
            onClick={() => navigate(`/${userRole}/profile`)}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-bold">
                {(user?.firstName?.[0] || '') + (user?.lastName?.[0] || '')}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-800 truncate">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-[11px] text-slate-400 capitalize truncate">{userRole?.replace('_', ' ')}</p>
            </div>
          </div>
        )}

        {/* Logout */}
        <button
          onClick={logout}
          className={cn(
            'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all duration-150',
            collapsed && 'justify-center px-2'
          )}
          title={collapsed ? 'Logout' : undefined}
        >
          <LogOut size={17} className="flex-shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>

        {/* Collapse toggle (desktop only) */}
        <button
          onClick={onCollapse}
          className="hidden lg:flex w-full items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-colors"
        >
          {collapsed
            ? <ChevronRight size={15} />
            : <><ChevronLeft size={15} /><span>Collapse</span></>
          }
        </button>
      </div>
    </aside>
  )
}
