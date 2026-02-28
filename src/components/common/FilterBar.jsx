import React from 'react'
import { cn } from '@utils/helpers'

export default function FilterBar({ filters = [], active = {}, onChange, className = '' }) {
  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {filters.map(filter => (
        <div key={filter.key} className="flex items-center gap-1.5">
          <label className="text-xs font-medium text-slate-500 whitespace-nowrap">{filter.label}:</label>
          <div className="flex gap-1">
            {filter.options.map(opt => (
              <button
                key={opt.value}
                onClick={() => onChange(filter.key, opt.value)}
                className={cn(
                  'px-3 py-1.5 rounded-xl text-xs font-medium transition-all',
                  (active[filter.key] === opt.value || (!active[filter.key] && opt.value === ''))
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-primary-300 hover:text-primary-600'
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
