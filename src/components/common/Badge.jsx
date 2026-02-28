import React from 'react'
import { cn } from '@utils/helpers'

const VARIANTS = {
  primary:  'bg-primary-100 text-primary-700',
  success:  'bg-green-100 text-green-700',
  warning:  'bg-amber-100 text-amber-700',
  danger:   'bg-red-100 text-red-700',
  info:     'bg-cyan-100 text-cyan-700',
  purple:   'bg-purple-100 text-purple-700',
  gray:     'bg-slate-100 text-slate-600',
  orange:   'bg-orange-100 text-orange-700',
}

export default function Badge({ children, variant = 'primary', size = 'sm', dot = false, className = '' }) {
  const sizeClass = size === 'xs' ? 'px-1.5 py-0.5 text-[10px]' : 'px-2.5 py-0.5 text-xs'
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full font-semibold', VARIANTS[variant] || VARIANTS.gray, sizeClass, className)}>
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full', `bg-current`)} />}
      {children}
    </span>
  )
}
