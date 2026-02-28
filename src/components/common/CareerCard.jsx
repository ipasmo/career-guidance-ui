import React from 'react'
import { Bookmark, BookmarkCheck, TrendingUp, DollarSign, Clock, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Badge from './Badge'
import { formatCurrency } from '@utils/helpers'
import { useStudentStore } from '@store'

export default function CareerCard({ career, matchScore, compact = false }) {
  const { savedCareers, saveCareer, setTargetCareer } = useStudentStore()
  const navigate = useNavigate()
  const isSaved = savedCareers.some(c => c.id === career.id)

  const demandColor = career.demand === 'High' ? 'success' : career.demand === 'Medium' ? 'warning' : 'gray'
  const matchColor = matchScore >= 80 ? '#22c55e' : matchScore >= 60 ? '#f59e0b' : matchScore >= 40 ? '#f97316' : '#ef4444'

  return (
    <div className="card-hover p-5">
      {/* Top Row */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          {/* Icon */}
          <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center text-xl flex-shrink-0">
            {career.icon || '💼'}
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-slate-900 truncate">{career.title}</h3>
            <p className="text-xs text-slate-500 truncate">{career.field}</p>
          </div>
        </div>
        {/* Save button */}
        <button
          onClick={(e) => { e.stopPropagation(); saveCareer(career) }}
          className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-colors flex-shrink-0"
        >
          {isSaved ? <BookmarkCheck size={16} className="text-primary-600" /> : <Bookmark size={16} />}
        </button>
      </div>

      {/* Match Score */}
      {matchScore !== undefined && (
        <div className="flex items-center gap-2 mb-3">
          <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full rounded-full transition-all duration-700" style={{ width: `${matchScore}%`, background: matchColor }} />
          </div>
          <span className="text-xs font-bold" style={{ color: matchColor }}>{matchScore}% match</span>
        </div>
      )}

      {!compact && (
        <p className="text-xs text-slate-500 mb-3 line-clamp-2">{career.description}</p>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="text-center bg-slate-50 rounded-lg p-2">
          <DollarSign size={12} className="mx-auto text-slate-400 mb-0.5" />
          <p className="text-[10px] font-semibold text-slate-700 truncate">{career.salaryMin ? `${Math.round(career.salaryMin/100000)}L+` : 'N/A'}</p>
          <p className="text-[9px] text-slate-400">Salary</p>
        </div>
        <div className="text-center bg-slate-50 rounded-lg p-2">
          <Clock size={12} className="mx-auto text-slate-400 mb-0.5" />
          <p className="text-[10px] font-semibold text-slate-700 truncate">{career.duration || '4yr'}</p>
          <p className="text-[9px] text-slate-400">Journey</p>
        </div>
        <div className="text-center bg-slate-50 rounded-lg p-2">
          <TrendingUp size={12} className="mx-auto text-slate-400 mb-0.5" />
          <Badge variant={demandColor} size="xs">{career.demand || 'Medium'}</Badge>
        </div>
      </div>

      {/* Tags */}
      {career.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-4">
          {career.tags.slice(0, 3).map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      )}

      {/* Action */}
      <button
        onClick={() => { setTargetCareer(career); navigate('/student/roadmap') }}
        className="btn-primary w-full text-xs py-2"
      >
        View Roadmap <ArrowRight size={13} />
      </button>
    </div>
  )
}
