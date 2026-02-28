import React from 'react'

export default function AppLoader({ message = 'Loading CareerPath AI...' }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white">
      {/* Logo */}
      <div className="relative mb-8">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-glow">
          <svg viewBox="0 0 40 40" className="w-12 h-12 text-white" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M20 4L4 14v12l16 10 16-10V14L20 4z" />
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M20 4v22M4 14l16 6 16-6" />
          </svg>
        </div>
        {/* Orbit ring */}
        <div className="absolute inset-0 rounded-full border-4 border-primary-200 border-t-primary-500 animate-spin" style={{ margin: '-8px' }} />
      </div>

      {/* Wordmark */}
      <h1 className="text-2xl font-display font-bold text-primary-700 mb-2">CareerPath AI</h1>
      <p className="text-sm text-slate-500 animate-pulse">{message}</p>

      {/* Progress dots */}
      <div className="flex gap-2 mt-8">
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className="w-2.5 h-2.5 rounded-full bg-primary-400 animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  )
}
