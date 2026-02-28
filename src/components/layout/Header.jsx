/* ================================================================
   Header — Top navigation bar
   ================================================================ */
import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Menu, Search, Bell, Sun, Moon, Globe, ChevronDown, Settings } from 'lucide-react'
import { useAuth }     from '@contexts/AuthContext'
import { useTheme }    from '@contexts/ThemeContext'
import { useLanguage } from '@contexts/LanguageContext'
import { useAppStore } from '@store'
import { getInitials } from '@utils/helpers'

export default function Header({ onMenuClick }) {
  const { user, logout }          = useAuth()
  const { theme, toggleTheme }    = useTheme()
  const { language, languages, changeLanguage } = useLanguage()
  const { notifications, unreadCount, markAllRead } = useAppStore()
  const navigate = useNavigate()

  const [searchOpen,   setSearchOpen]   = useState(false)
  const [profileOpen,  setProfileOpen]  = useState(false)
  const [notiOpen,     setNotiOpen]     = useState(false)
  const [langOpen,     setLangOpen]     = useState(false)
  const [searchQuery,  setSearchQuery]  = useState('')
  const searchRef   = useRef(null)
  const profileRef  = useRef(null)
  const notiRef     = useRef(null)
  const langRef     = useRef(null)

  /* Close dropdowns on outside click */
  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false)
      if (notiRef.current   && !notiRef.current.contains(e.target))     setNotiOpen(false)
      if (langRef.current   && !langRef.current.contains(e.target))     setLangOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const role = user?.role || 'student'
  const profilePath = `/${role}/profile`

  return (
    <header className="h-16 bg-white border-b border-slate-100 flex items-center px-4 gap-3 flex-shrink-0 z-20">
      {/* Mobile menu toggle */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition-colors"
      >
        <Menu size={20} />
      </button>

      {/* ── Search ────────────────────────────────────────────── */}
      <div className="flex-1 max-w-xl">
        {searchOpen ? (
          <div className="relative" ref={searchRef}>
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              autoFocus
              type="text"
              placeholder="Search careers, colleges, exams..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              onBlur={() => { if (!searchQuery) setSearchOpen(false) }}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
            />
          </div>
        ) : (
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-600 transition-colors"
          >
            <Search size={16} />
            <span className="hidden sm:inline">Search careers, colleges...</span>
          </button>
        )}
      </div>

      <div className="flex items-center gap-1 ml-auto">
        {/* ── Language ─────────────────────────────────────────── */}
        <div className="relative" ref={langRef}>
          <button
            onClick={() => setLangOpen(!langOpen)}
            className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-slate-500 hover:bg-slate-100 transition-colors text-xs font-medium"
          >
            <Globe size={16} />
            <span className="hidden sm:inline">{languages[language]?.flag}</span>
          </button>
          {langOpen && (
            <div className="absolute right-0 top-full mt-1 w-44 bg-white rounded-xl shadow-lg border border-slate-100 py-1 z-50">
              {Object.entries(languages).map(([code, lang]) => (
                <button
                  key={code}
                  onClick={() => { changeLanguage(code); setLangOpen(false) }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm transition-colors ${
                    language === code ? 'bg-primary-50 text-primary-700 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{lang.flag}</span>
                  <span>{lang.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── Theme Toggle ─────────────────────────────────────── */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition-colors"
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        {/* ── Notifications ────────────────────────────────────── */}
        <div className="relative" ref={notiRef}>
          <button
            onClick={() => { setNotiOpen(!notiOpen); if (!notiOpen && unreadCount) markAllRead() }}
            className="relative p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition-colors"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>
          {notiOpen && (
            <div className="absolute right-0 top-full mt-1 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 z-50 overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-800">Notifications</h3>
                {notifications.length > 0 && (
                  <button className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                    Clear all
                  </button>
                )}
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="py-10 text-center">
                    <Bell size={28} className="mx-auto text-slate-300 mb-2" />
                    <p className="text-sm text-slate-400">No notifications yet</p>
                  </div>
                ) : (
                  notifications.slice(0, 8).map(n => (
                    <div key={n.id} className={`px-4 py-3 border-b border-slate-50 hover:bg-slate-50 transition-colors ${!n.read ? 'bg-primary-50/30' : ''}`}>
                      <p className="text-sm font-medium text-slate-800">{n.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{n.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* ── Profile ───────────────────────────────────────────── */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {getInitials(`${user?.firstName || ''} ${user?.lastName || ''}`)}
            </div>
            <div className="hidden md:block text-left min-w-0">
              <p className="text-sm font-semibold text-slate-800 truncate max-w-[100px]">
                {user?.firstName || 'User'}
              </p>
              <p className="text-[10px] text-slate-400 capitalize">{role?.replace('_', ' ')}</p>
            </div>
            <ChevronDown size={14} className="text-slate-400 hidden md:block" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-full mt-1 w-52 bg-white rounded-2xl shadow-xl border border-slate-100 py-1 z-50">
              <div className="px-4 py-3 border-b border-slate-100">
                <p className="text-sm font-semibold text-slate-800">{user?.firstName} {user?.lastName}</p>
                <p className="text-xs text-slate-500 mt-0.5">{user?.email}</p>
              </div>
              <button onClick={() => { navigate(profilePath); setProfileOpen(false) }}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors">
                <Settings size={15} /> Settings
              </button>
              <div className="border-t border-slate-100 mt-1 pt-1">
                <button onClick={logout}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
