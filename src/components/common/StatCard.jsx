import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@utils/helpers'

export default function StatCard({
  title, value, change, changeLabel, icon: Icon,
  color = 'blue', trend = 'up', suffix = '', prefix = '',
  loading = false, onClick
}) {
  const colorMap = {
    blue:   { bg: 'bg-primary-50',   icon: 'bg-primary-100 text-primary-600',   val: 'text-primary-700' },
    green:  { bg: 'bg-green-50',     icon: 'bg-green-100 text-green-600',       val: 'text-green-700' },
    orange: { bg: 'bg-orange-50',    icon: 'bg-orange-100 text-orange-600',     val: 'text-orange-700' },
    purple: { bg: 'bg-purple-50',    icon: 'bg-purple-100 text-purple-600',     val: 'text-purple-700' },
    red:    { bg: 'bg-red-50',       icon: 'bg-red-100 text-red-600',           val: 'text-red-700' },
    cyan:   { bg: 'bg-cyan-50',      icon: 'bg-cyan-100 text-cyan-600',         val: 'text-cyan-700' },
  }
  const c = colorMap[color] || colorMap.blue

  if (loading) {
    return (
      <div className="card p-5 animate-pulse">
        <div className="flex items-center justify-between mb-4">
          <div className="h-4 bg-slate-200 rounded w-28" />
          <div className="w-10 h-10 bg-slate-200 rounded-xl" />
        </div>
        <div className="h-8 bg-slate-200 rounded w-20 mb-2" />
        <div className="h-3 bg-slate-200 rounded w-24" />
      </div>
    )
  }

  return (
    <div
      className={cn('card p-5 transition-all duration-200', onClick && 'cursor-pointer hover:shadow-card-hover hover:-translate-y-0.5')}
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        {Icon && (
          <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', c.icon)}>
            <Icon size={20} />
          </div>
        )}
      </div>

      <p className={cn('text-3xl font-display font-bold', c.val)}>
        {prefix}{typeof value === 'number' ? value.toLocaleString('en-IN') : value}{suffix}
      </p>

      {(change !== undefined || changeLabel) && (
        <div className="flex items-center gap-1.5 mt-2">
          {change !== undefined && (
            <span className={cn(
              'inline-flex items-center gap-0.5 text-xs font-semibold',
              trend === 'up' ? 'text-green-600' : 'text-red-500'
            )}>
              {trend === 'up' ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
              {change > 0 ? '+' : ''}{change}%
            </span>
          )}
          {changeLabel && <span className="text-xs text-slate-400">{changeLabel}</span>}
        </div>
      )}
    </div>
  )
}
