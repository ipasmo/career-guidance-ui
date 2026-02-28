import React from 'react'
import { getInitials, cn } from '@utils/helpers'

const colorPairs = [
  ['from-primary-400','to-primary-600'],
  ['from-purple-400','to-purple-600'],
  ['from-green-400','to-green-600'],
  ['from-orange-400','to-orange-600'],
  ['from-cyan-400','to-cyan-600'],
  ['from-pink-400','to-pink-600'],
]
const getColor = (name) => colorPairs[(name?.charCodeAt(0) || 0) % colorPairs.length]

export default function Avatar({ name = '', src, size = 'md', shape = 'rounded-xl', className = '' }) {
  const sizeMap = { xs: 'w-6 h-6 text-[9px]', sm: 'w-8 h-8 text-[11px]', md: 'w-10 h-10 text-sm', lg: 'w-12 h-12 text-base', xl: 'w-16 h-16 text-xl' }
  const [from, to] = getColor(name)
  return src ? (
    <img src={src} alt={name} className={cn(sizeMap[size], shape, 'object-cover flex-shrink-0', className)} />
  ) : (
    <div className={cn(sizeMap[size], shape, `bg-gradient-to-br ${from} ${to}`, 'flex items-center justify-center text-white font-bold flex-shrink-0', className)}>
      {getInitials(name)}
    </div>
  )
}
