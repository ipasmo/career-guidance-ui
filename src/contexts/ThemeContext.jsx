import React, { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('cg_theme') || 'light')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('cg_theme', theme)
  }, [theme])

  const toggleTheme    = () => setTheme(t => t === 'light' ? 'dark' : 'light')
  const toggleSidebar  = () => setSidebarOpen(o => !o)
  const collapseSidebar= () => setSidebarCollapsed(c => !c)

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, sidebarOpen, setSidebarOpen, toggleSidebar, sidebarCollapsed, collapseSidebar }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
