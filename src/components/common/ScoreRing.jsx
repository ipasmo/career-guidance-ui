import React from 'react'

/**
 * ScoreRing — circular progress indicator for scores
 */
export default function ScoreRing({ score = 0, max = 100, size = 100, strokeWidth = 8, color = '#2563eb', label, sublabel, className = '' }) {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const percent = Math.min(100, Math.max(0, (score / max) * 100))
  const offset = circumference - (percent / 100) * circumference

  return (
    <div className={`relative inline-flex items-center justify-center flex-col ${className}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Background */}
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#e2e8f0" strokeWidth={strokeWidth} />
        {/* Progress */}
        <circle
          cx={size / 2} cy={size / 2} r={radius} fill="none"
          stroke={color} strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.8s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-0.5">
        <span className="text-2xl font-display font-bold text-slate-800">{Math.round(score)}{max === 100 ? '%' : ''}</span>
        {label && <span className="text-[10px] text-slate-500 font-medium text-center px-2 leading-tight">{label}</span>}
        {sublabel && <span className="text-[9px] text-slate-400 text-center">{sublabel}</span>}
      </div>
    </div>
  )
}
