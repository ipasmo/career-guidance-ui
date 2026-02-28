import React from 'react'
import { cn } from '@utils/helpers'

export default function ProgressBar({ value = 0, max = 100, color = 'primary', size = 'md', showLabel = false, label, animated = true, className = '' }) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100))
  const colorMap = {
    primary: 'from-primary-400 to-primary-600',
    green:   'from-green-400 to-green-600',
    orange:  'from-orange-400 to-orange-600',
    purple:  'from-purple-400 to-purple-600',
    red:     'from-red-400 to-red-600',
    cyan:    'from-cyan-400 to-cyan-600',
  }
  const sizeMap = { xs: 'h-1', sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' }

  return (
    <div className={cn('w-full', className)}>
      {(showLabel || label) && (
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-slate-600">{label}</span>
          <span className="text-xs font-semibold text-slate-700">{Math.round(percent)}%</span>
        </div>
      )}
      <div className={cn('relative bg-slate-100 rounded-full overflow-hidden', sizeMap[size] || sizeMap.md)}>
        <div
          className={cn('absolute inset-y-0 left-0 rounded-full bg-gradient-to-r', colorMap[color] || colorMap.primary, animated && 'transition-all duration-700 ease-out')}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
