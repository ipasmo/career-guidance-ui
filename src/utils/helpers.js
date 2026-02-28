/* ================================================================
   helpers.js — General utility functions
   ================================================================ */

/** Format a number with commas e.g. 1000000 → "1,00,000" (Indian) */
export const formatNumber = (n) =>
  new Intl.NumberFormat('en-IN').format(n)

/** Format currency */
export const formatCurrency = (amount, currency = 'INR') =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount)

/** Truncate text with ellipsis */
export const truncate = (str, maxLen = 100) =>
  str.length > maxLen ? str.substring(0, maxLen) + '…' : str

/** Generate initials from name */
export const getInitials = (name = '') =>
  name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)

/** Get relative time e.g. "2 hours ago" */
export const timeAgo = (dateStr) => {
  const now  = new Date()
  const date = new Date(dateStr)
  const diff = Math.floor((now - date) / 1000)
  if (diff < 60)    return `${diff}s ago`
  if (diff < 3600)  return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  if (diff < 2592000) return `${Math.floor(diff / 86400)}d ago`
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

/** Format date */
export const formatDate = (dateStr, options = {}) =>
  new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', ...options })

/** Calculate age from DOB */
export const calcAge = (dob) => {
  const diff = Date.now() - new Date(dob).getTime()
  return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25))
}

/** Debounce function */
export const debounce = (fn, delay = 300) => {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

/** Deep clone an object */
export const deepClone = (obj) => JSON.parse(JSON.stringify(obj))

/** Generate a random ID */
export const genId = () => Math.random().toString(36).slice(2, 11)

/** Capitalize first letter */
export const capitalize = (str) => str ? str.charAt(0).toUpperCase() + str.slice(1).toLowerCase() : ''

/** Convert snake_case to Title Case */
export const snakeToTitle = (str = '') =>
  str.split('_').map(capitalize).join(' ')

/** Clamp a number */
export const clamp = (val, min, max) => Math.min(Math.max(val, min), max)

/** Percentage */
export const toPercent = (val, total) => total === 0 ? 0 : Math.round((val / total) * 100)

/** Sleep / delay */
export const sleep = (ms) => new Promise(r => setTimeout(r, ms))

/** Class names helper */
export const cn = (...classes) => classes.filter(Boolean).join(' ')

/** Score color */
export const scoreColor = (score) => {
  if (score >= 80) return 'text-green-600'
  if (score >= 60) return 'text-yellow-600'
  if (score >= 40) return 'text-orange-500'
  return 'text-red-500'
}

/** Score label */
export const scoreLabel = (score) => {
  if (score >= 80) return 'Excellent'
  if (score >= 60) return 'Good'
  if (score >= 40) return 'Average'
  return 'Needs Improvement'
}

/** Sort array of objects */
export const sortBy = (arr, key, dir = 'asc') =>
  [...arr].sort((a, b) => dir === 'asc' ? (a[key] > b[key] ? 1 : -1) : (a[key] < b[key] ? 1 : -1))

/** Group array by key */
export const groupBy = (arr, key) =>
  arr.reduce((acc, item) => {
    const group = item[key]
    acc[group] = acc[group] || []
    acc[group].push(item)
    return acc
  }, {})
