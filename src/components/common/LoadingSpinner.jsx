import React from 'react'

export default function LoadingSpinner({ size = 'md', color = 'primary', text, fullPage = false }) {
  const sizeMap = { xs: 'w-4 h-4 border-2', sm: 'w-6 h-6 border-2', md: 'w-8 h-8 border-2', lg: 'w-12 h-12 border-3', xl: 'w-16 h-16 border-4' }
  const colorMap = { primary: 'border-primary-200 border-t-primary-600', white: 'border-white/30 border-t-white', gray: 'border-slate-200 border-t-slate-500' }

  const spinner = (
    <div className="flex flex-col items-center gap-3">
      <div className={`rounded-full animate-spin ${sizeMap[size] || sizeMap.md} ${colorMap[color] || colorMap.primary}`} />
      {text && <p className="text-sm text-slate-500 animate-pulse">{text}</p>}
    </div>
  )

  if (fullPage) return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
      {spinner}
    </div>
  )

  return spinner
}
