/* ================================================================
   tokenUtils — JWT helpers
   ================================================================ */
const TOKEN_KEY = 'cg_access_token'

export const tokenUtils = {
  setToken: (token) => localStorage.setItem(TOKEN_KEY, token),
  getToken: () => localStorage.getItem(TOKEN_KEY),
  removeToken: () => localStorage.removeItem(TOKEN_KEY),

  decodeToken: (token) => {
    try {
      const base64Url = token.split('.')[1]
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
      const jsonPayload = decodeURIComponent(
        window.atob(base64).split('').map(c =>
          '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
        ).join('')
      )
      return JSON.parse(jsonPayload)
    } catch {
      return null
    }
  },

  isExpired: (token) => {
    try {
      const decoded = tokenUtils.decodeToken(token)
      if (!decoded?.exp) return true
      return decoded.exp * 1000 < Date.now()
    } catch {
      return true
    }
  },

  getExpiryTime: (token) => {
    try {
      const decoded = tokenUtils.decodeToken(token)
      return decoded?.exp ? new Date(decoded.exp * 1000) : null
    } catch {
      return null
    }
  },
}
