import React, { useState, useMemo, useEffect } from 'react'
import { Calendar, Clock, BookOpen, ExternalLink, Bell, BellOff } from 'lucide-react'
import PageHeader from '@components/common/PageHeader'
import Badge from '@components/common/Badge'
import FilterBar from '@components/common/FilterBar'
import SearchInput from '@components/common/SearchInput'
import { ENTRANCE_EXAMS } from '@data/academicData'
import { cn } from '@utils/helpers'

const FIELDS = ['All', 'Engineering', 'Medical', 'Management', 'Law', 'Design', 'Government']

function CountdownBadge({ dateStr }) {
  const days = useMemo(() => {
    const diff = new Date(dateStr) - new Date()
    return Math.max(0, Math.ceil(diff / 86400000))
  }, [dateStr])

  const color = days < 30 ? 'danger' : days < 60 ? 'amber' : 'success'
  const label = days === 0 ? 'Today!' : days === 1 ? 'Tomorrow' : `${days} days`
  return <Badge variant={color} size="sm">{label}</Badge>
}

function ExamCard({ exam, tracked, onToggle }) {
  return (
    <div className={cn('card hover:card-hover transition-all', tracked ? 'border-l-4 border-l-primary-500' : '')}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-slate-800">{exam.name}</h3>
            <Badge variant={exam.level === 'National' ? 'primary' : 'slate'} size="sm">{exam.level}</Badge>
            {exam.field && <Badge variant="purple" size="sm">{exam.field}</Badge>}
          </div>
          <p className="text-sm text-slate-500 mt-1">{exam.description}</p>
          <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1"><Calendar size={12} /> {exam.examDate || exam.nextDate}</span>
            <span className="flex items-center gap-1"><Clock size={12} /> Registration: {exam.regClose || 'TBA'}</span>
            <span className="flex items-center gap-1"><BookOpen size={12} /> {exam.mode || 'Online'}</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-1">
            {exam.degreeTypes?.slice(0, 4).map(d => <Badge key={d} variant="slate" size="sm">{d}</Badge>)}
          </div>
        </div>
        <div className="flex flex-col items-end gap-2 flex-shrink-0">
          <CountdownBadge dateStr={exam.examDate || exam.nextDate} />
          <button onClick={() => onToggle(exam.id)}
            className={cn('p-1.5 rounded-lg transition-colors', tracked ? 'bg-primary-100 text-primary-600 hover:bg-primary-200' : 'bg-slate-100 text-slate-400 hover:bg-slate-200')}>
            {tracked ? <Bell size={14} /> : <BellOff size={14} />}
          </button>
          {exam.website && (
            <a href={exam.website} target="_blank" rel="noreferrer"
              className="text-xs text-primary-600 hover:underline flex items-center gap-0.5">
              Official site <ExternalLink size={10} />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default function EntranceExams() {
  const [search, setSearch]     = useState('')
  const [field, setField]       = useState('All')
  const [tracked, setTracked]   = useState([])

  const toggle = (id) => setTracked(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id])

  const filtered = useMemo(() => {
    let list = [...ENTRANCE_EXAMS]
    if (search)        list = list.filter(e => e.name.toLowerCase().includes(search.toLowerCase()))
    if (field !== 'All') list = list.filter(e => e.field === field)
    list.sort((a, b) => {
      const da = new Date(a.examDate || a.nextDate || '2099-01-01')
      const db = new Date(b.examDate || b.nextDate || '2099-01-01')
      return da - db
    })
    return list
  }, [search, field])

  return (
    <div className="space-y-5">
      <PageHeader title="Entrance Exams" subtitle="Track upcoming exams, deadlines and registration windows"
        actions={<Badge variant="primary">{tracked.length} tracked</Badge>}
      />
      <div className="card space-y-3">
        <SearchInput value={search} onChange={setSearch} placeholder="Search exams..." />
        <div className="flex flex-wrap gap-2">
          <span className="text-xs font-medium text-slate-500 self-center">Field:</span>
          <FilterBar options={FIELDS} value={field} onChange={setField} />
        </div>
      </div>
      <div className="space-y-3">
        {filtered.map(exam => (
          <ExamCard key={exam.id} exam={exam}
            tracked={tracked.includes(exam.id)} onToggle={toggle} />
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-400">No exams found</div>
        )}
      </div>
    </div>
  )
}
