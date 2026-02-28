/* ================================================================
   AuthContext — JWT + RBAC Authentication
   ================================================================ */
import React, { createContext, useContext, useEffect, useReducer, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { authService } from '@services/authService'
import { tokenUtils } from '@utils/tokenUtils'

const AuthContext = createContext(null)

const ROLE_ROUTES = {
  student:     '/student/dashboard',
  parent:      '/parent/dashboard',
  counselor:   '/counselor/dashboard',
  admin:       '/admin/dashboard',
  super_admin: '/admin/dashboard',
  employer:    '/employer/dashboard',
}

/* ── Reducer ─────────────────────────────────────────────────── */
const initialState = {
  user:        null,
  token:       null,
  isLoading:   true,
  isAuthenticated: false,
}

function authReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload.user, token: action.payload.token, isAuthenticated: true, isLoading: false }
    case 'LOGOUT':
      return { ...initialState, isLoading: false }
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    case 'UPDATE_USER':
      return { ...state, user: { ...state.user, ...action.payload } }
    default:
      return state
  }
}

/* ── Provider ─────────────────────────────────────────────────── */
export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState)
  const navigate = useNavigate()

  /* Restore session on mount */
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const token = tokenUtils.getToken()
        if (!token || tokenUtils.isExpired(token)) {
          dispatch({ type: 'SET_LOADING', payload: false })
          return
        }
        const user = tokenUtils.decodeToken(token)
        dispatch({ type: 'SET_USER', payload: { user, token } })
      } catch {
        tokenUtils.removeToken()
        dispatch({ type: 'SET_LOADING', payload: false })
      }
    }
    restoreSession()
  }, [])

  /* ── Actions ─────────────────────────────────────────────── */
  const login = useCallback(async (credentials) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      const { user, token } = await authService.login(credentials)
      tokenUtils.setToken(token)
      dispatch({ type: 'SET_USER', payload: { user, token } })
      toast.success(`Welcome back, ${user.firstName}!`)
      navigate(ROLE_ROUTES[user.role] || '/')
      return { success: true }
    } catch (error) {
      dispatch({ type: 'SET_LOADING', payload: false })
      return { success: false, error: error.message || 'Login failed' }
    }
  }, [navigate])

  const register = useCallback(async (data) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      const { user, token } = await authService.register(data)
      tokenUtils.setToken(token)
      dispatch({ type: 'SET_USER', payload: { user, token } })
      toast.success('Account created successfully!')
      navigate(ROLE_ROUTES[user.role] || '/')
      return { success: true }
    } catch (error) {
      dispatch({ type: 'SET_LOADING', payload: false })
      return { success: false, error: error.message || 'Registration failed' }
    }
  }, [navigate])

  const logout = useCallback(() => {
    tokenUtils.removeToken()
    dispatch({ type: 'LOGOUT' })
    toast.success('Logged out successfully')
    navigate('/login')
  }, [navigate])

  const updateProfile = useCallback((data) => {
    dispatch({ type: 'UPDATE_USER', payload: data })
  }, [])

  /* ── Helpers ─────────────────────────────────────────────── */
  const hasRole  = useCallback((roles) => roles.includes(state.user?.role), [state.user])
  const hasPermission = useCallback((perm) => state.user?.permissions?.includes(perm), [state.user])

  const value = {
    ...state,
    login,
    register,
    logout,
    updateProfile,
    hasRole,
    hasPermission,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
