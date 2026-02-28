/* ================================================================
   apiClient — Axios instance with interceptors
   ================================================================ */
import axios from 'axios'
import { tokenUtils } from '@utils/tokenUtils'
import toast from 'react-hot-toast'

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1'

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Accept':       'application/json',
  },
})

/* ── Request Interceptor ─────────────────────────────────────── */
apiClient.interceptors.request.use(
  (config) => {
    const token = tokenUtils.getToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

/* ── Response Interceptor ─────────────────────────────────────── */
apiClient.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const { response } = error

    if (!response) {
      toast.error('Network error. Please check your connection.')
      return Promise.reject(new Error('Network Error'))
    }

    if (response.status === 401) {
      tokenUtils.removeToken()
      window.location.href = '/login'
      return Promise.reject(new Error('Unauthorized'))
    }

    if (response.status === 403) {
      toast.error('You do not have permission to perform this action.')
      return Promise.reject(new Error('Forbidden'))
    }

    if (response.status === 422) {
      const msg = response.data?.detail?.[0]?.msg || 'Validation error'
      return Promise.reject(new Error(msg))
    }

    if (response.status >= 500) {
      toast.error('Server error. Please try again later.')
      return Promise.reject(new Error('Server Error'))
    }

    const message = response.data?.message || response.data?.detail || 'An error occurred'
    return Promise.reject(new Error(message))
  }
)

export default apiClient
