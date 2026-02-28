/* ================================================================
   authService — Authentication API calls
   ================================================================ */
import apiClient from './apiClient'

export const authService = {
  /** Login with email + password */
  login: (credentials) =>
    apiClient.post('/auth/login', credentials),

  /** Register new user */
  register: (data) =>
    apiClient.post('/auth/register', data),

  /** Request password reset email */
  forgotPassword: (email) =>
    apiClient.post('/auth/forgot-password', { email }),

  /** Reset password with token */
  resetPassword: (token, password) =>
    apiClient.post('/auth/reset-password', { token, password }),

  /** Refresh access token */
  refreshToken: (refreshToken) =>
    apiClient.post('/auth/refresh', { refresh_token: refreshToken }),

  /** Verify email with OTP */
  verifyEmail: (otp) =>
    apiClient.post('/auth/verify-email', { otp }),

  /** Social login (Google / Microsoft) */
  socialLogin: (provider, accessToken) =>
    apiClient.post('/auth/social', { provider, access_token: accessToken }),

  /** Get current user profile */
  getProfile: () =>
    apiClient.get('/auth/me'),

  /** Update profile */
  updateProfile: (data) =>
    apiClient.patch('/auth/me', data),

  /** Change password */
  changePassword: (data) =>
    apiClient.post('/auth/change-password', data),

  /** Logout (invalidate token server-side) */
  logout: () =>
    apiClient.post('/auth/logout'),
}
