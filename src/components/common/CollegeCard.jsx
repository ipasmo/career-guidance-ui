import React from 'react'
import { MapPin, Star, BookmarkCheck, Bookmark, ExternalLink } from 'lucide-react'
import Badge from './Badge'
import { useStudentStore } from '@store'

export default function CollegeCard({ college }) {
  const { savedColleges, saveCollege } = useStudentStore()
  const isSaved = savedColleges.some(c => c.id === college.id)
  const tierColor = { 'IIT': 'purple', 'NIT': 'primary', 'IIIT': 'cyan', 'Central': 'success', 'State': 'gray', 'Private': 'orange' }

  return (
    <div className="card-hover p-5">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-2xl flex-shrink-0">
            {college.logo || '🏛️'}
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-slate-900 line-clamp-2 leading-tight">{college.name}</h3>
            <div className="flex items-center gap-1 mt-0.5">
              <MapPin size={11} className="text-slate-400 flex-shrink-0" />
              <p className="text-xs text-slate-500 truncate">{college.city}, {college.state}</p>
            </div>
          </div>
        </div>
        <button onClick={() => saveCollege(college)} className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-colors flex-shrink-0">
          {isSaved ? <BookmarkCheck size={16} className="text-primary-600" /> : <Bookmark size={16} />}
        </button>
      </div>

      {/* Rating & Rank */}
      <div className="flex items-center gap-3 mb-3">
        <div className="flex items-center gap-1">
          <Star size={13} className="text-amber-400 fill-amber-400" />
          <span className="text-xs font-semibold text-slate-700">{college.rating || '4.2'}</span>
        </div>
        {college.nirf && <span className="text-xs text-slate-500">NIRF #{college.nirf}</span>}
        <Badge variant={tierColor[college.type] || 'gray'} size="xs">{college.type}</Badge>
      </div>

      {/* Streams */}
      {college.streams?.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-4">
          {college.streams.slice(0, 4).map(s => <span key={s} className="tag">{s}</span>)}
          {college.streams.length > 4 && <span className="tag">+{college.streams.length - 4}</span>}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 gap-2 mb-4 text-center">
        <div className="bg-slate-50 rounded-lg p-2">
          <p className="text-xs font-bold text-slate-800">{college.fees ? `₹${Math.round(college.fees/100000)}L/yr` : 'N/A'}</p>
          <p className="text-[10px] text-slate-400">Tuition</p>
        </div>
        <div className="bg-slate-50 rounded-lg p-2">
          <p className="text-xs font-bold text-slate-800">{college.placement || 'N/A'}</p>
          <p className="text-[10px] text-slate-400">Avg Package</p>
        </div>
      </div>

      <button className="btn-outline w-full text-xs py-2">
        View Details <ExternalLink size={12} />
      </button>
    </div>
  )
}
