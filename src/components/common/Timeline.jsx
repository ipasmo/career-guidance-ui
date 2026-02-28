import React from 'react'
import { CheckCircle, Circle, Lock } from 'lucide-react'
import { cn } from '@utils/helpers'

export default function Timeline({ steps = [] }) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-slate-200" />

      <div className="space-y-6">
        {steps.map((step, idx) => {
          const isCompleted = step.status === 'completed'
          const isActive    = step.status === 'active'
          const isLocked    = step.status === 'locked'

          return (
            <div key={step.id || idx} className="relative flex gap-4">
              {/* Icon */}
              <div className={cn(
                'relative z-10 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 border-2 transition-all',
                isCompleted ? 'bg-green-500 border-green-500 text-white' :
                isActive    ? 'bg-primary-500 border-primary-500 text-white shadow-glow' :
                isLocked    ? 'bg-slate-50 border-slate-200 text-slate-300' :
                              'bg-white border-slate-200 text-slate-400'
              )}>
                {isCompleted ? <CheckCircle size={18} />
                : isLocked   ? <Lock size={14} />
                :              <span className="text-xs font-bold">{idx + 1}</span>}
              </div>

              {/* Content */}
              <div className={cn('flex-1 pb-2', isActive && 'bg-primary-50 -mx-2 px-4 py-3 rounded-xl border border-primary-200')}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className={cn('text-sm font-semibold', isCompleted ? 'text-green-700' : isActive ? 'text-primary-700' : isLocked ? 'text-slate-400' : 'text-slate-700')}>
                      {step.title}
                    </h4>
                    {step.subtitle && <p className="text-xs text-slate-500 mt-0.5">{step.subtitle}</p>}
                    {step.description && <p className="text-xs text-slate-400 mt-1 line-clamp-2">{step.description}</p>}
                  </div>
                  {step.duration && (
                    <span className="tag flex-shrink-0">{step.duration}</span>
                  )}
                </div>

                {/* Milestones */}
                {step.milestones?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {step.milestones.map(m => (
                      <span key={m} className="inline-flex items-center gap-1 text-[10px] text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded-full">
                        <Circle size={6} className={isCompleted ? 'text-green-500 fill-green-500' : 'text-slate-300 fill-slate-300'} />
                        {m}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
