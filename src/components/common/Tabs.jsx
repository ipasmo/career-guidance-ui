import React, { useState } from 'react'
import { cn } from '@utils/helpers'

export default function Tabs({ tabs = [], defaultTab, variant = 'line', className = '' }) {
  const [active, setActive] = useState(defaultTab || tabs[0]?.id)

  const variantStyles = {
    line:  { wrapper: 'border-b border-slate-200', tab: (a) => cn('pb-3 px-1 text-sm font-medium border-b-2 transition-colors', a ? 'border-primary-600 text-primary-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300') },
    pill:  { wrapper: 'bg-slate-100 rounded-xl p-1', tab: (a) => cn('px-4 py-2 rounded-lg text-sm font-medium transition-all', a ? 'bg-white text-primary-700 shadow-sm' : 'text-slate-500 hover:text-slate-700') },
    card:  { wrapper: 'flex gap-2', tab: (a) => cn('px-4 py-2 rounded-xl text-sm font-medium transition-all border', a ? 'bg-primary-50 border-primary-200 text-primary-700' : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300') },
  }
  const v = variantStyles[variant] || variantStyles.line
  const activeTab = tabs.find(t => t.id === active) || tabs[0]

  return (
    <div className={className}>
      <div className={cn('flex gap-4 mb-6', v.wrapper)}>
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActive(tab.id)} className={v.tab(active === tab.id)}>
            <span className="flex items-center gap-2">
              {tab.icon && <tab.icon size={15} />}
              {tab.label}
              {tab.count !== undefined && <span className={cn('inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold', active === tab.id ? 'bg-primary-200 text-primary-700' : 'bg-slate-200 text-slate-500')}>{tab.count}</span>}
            </span>
          </button>
        ))}
      </div>
      <div>{activeTab?.content}</div>
    </div>
  )
}
