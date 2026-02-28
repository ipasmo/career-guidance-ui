import React, { useState } from 'react'
import { Plus, Pencil, CheckCircle, TrendingUp, Award, X } from 'lucide-react'
import PageHeader from '@components/common/PageHeader'
import ProgressBar from '@components/common/ProgressBar'
import Badge from '@components/common/Badge'
import Modal from '@components/common/Modal'
import { useStudentStore } from '@store'
import { cn } from '@utils/helpers'

const DEFAULT_SKILLS = [
  { id: 'py',    name: 'Python',       category: 'Technical',  level: 65, target: 90 },
  { id: 'math',  name: 'Mathematics',  category: 'Academic',   level: 80, target: 95 },
  { id: 'comm',  name: 'Communication',category: 'Soft Skills',level: 55, target: 80 },
  { id: 'prob',  name: 'Problem Solving',category:'Cognitive', level: 72, target: 90 },
  { id: 'html',  name: 'HTML/CSS',     category: 'Technical',  level: 45, target: 70 },
  { id: 'lead',  name: 'Leadership',   category: 'Soft Skills',level: 40, target: 75 },
  { id: 'stat',  name: 'Statistics',   category: 'Academic',   level: 60, target: 85 },
  { id: 'crit',  name: 'Critical Thinking',category:'Cognitive',level:68, target: 90 },
]

const CATEGORIES = ['All', 'Technical', 'Academic', 'Soft Skills', 'Cognitive']

const CAT_COLORS = {
  Technical:  { badge: 'primary', bar: 'primary' },
  Academic:   { badge: 'purple',  bar: 'purple'  },
  'Soft Skills':{ badge: 'green', bar: 'green'   },
  Cognitive:  { badge: 'amber',   bar: 'amber'   },
}

export default function SkillTracker() {
  const [skills, setSkills]   = useState(DEFAULT_SKILLS)
  const [filter, setFilter]   = useState('All')
  const [editSkill, setEdit]  = useState(null)
  const [addOpen, setAddOpen] = useState(false)
  const [newSkill, setNew]    = useState({ name: '', category: 'Technical', level: 50, target: 80 })

  const filtered = filter === 'All' ? skills : skills.filter(s => s.category === filter)
  const overallAvg = Math.round(skills.reduce((s, sk) => s + sk.level, 0) / skills.length)
  const strong = skills.filter(s => s.level >= 70).length
  const needWork = skills.filter(s => s.level < 50).length

  const updateLevel = (id, level) => setSkills(p => p.map(s => s.id === id ? { ...s, level: Number(level) } : s))
  const addSkill = () => {
    if (!newSkill.name.trim()) return
    setSkills(p => [...p, { ...newSkill, id: Date.now().toString() }])
    setNew({ name: '', category: 'Technical', level: 50, target: 80 })
    setAddOpen(false)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Skill Tracker" subtitle="Monitor and improve your career-relevant skills"
        actions={
          <button onClick={() => setAddOpen(true)} className="btn-primary text-sm">
            <Plus size={15} /> Add Skill
          </button>
        }
      />

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center py-5">
          <div className="text-3xl font-extrabold text-primary-600">{overallAvg}%</div>
          <div className="text-xs text-slate-500 mt-1">Overall Avg</div>
        </div>
        <div className="card text-center py-5">
          <div className="text-3xl font-extrabold text-green-600">{strong}</div>
          <div className="text-xs text-slate-500 mt-1">Strong Skills (≥70)</div>
        </div>
        <div className="card text-center py-5">
          <div className="text-3xl font-extrabold text-amber-600">{needWork}</div>
          <div className="text-xs text-slate-500 mt-1">Need Work (&lt;50)</div>
        </div>
      </div>

      {/* Category filter */}
      <div className="flex gap-2 flex-wrap">
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setFilter(c)}
            className={cn('text-sm px-3 py-1.5 rounded-xl font-medium transition-all border',
              filter === c ? 'bg-primary-600 text-white border-primary-600' : 'bg-white text-slate-600 border-slate-200 hover:border-primary-300')}>
            {c}
          </button>
        ))}
      </div>

      {/* Skill list */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filtered.map(skill => {
          const colors = CAT_COLORS[skill.category] || CAT_COLORS.Technical
          const gap = skill.target - skill.level
          return (
            <div key={skill.id} className="card group hover:card-hover transition-all">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-800 text-sm">{skill.name}</span>
                    <Badge variant={colors.badge} size="sm">{skill.category}</Badge>
                  </div>
                  {gap > 0
                    ? <div className="text-xs text-slate-400 mt-0.5">Target: {skill.target}% &nbsp;·&nbsp; Gap: {gap}%</div>
                    : <div className="text-xs text-green-600 mt-0.5 flex items-center gap-1"><CheckCircle size={10} /> Target reached!</div>}
                </div>
                <button onClick={() => setEdit(skill)}
                  className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-slate-600 transition-all p-1">
                  <Pencil size={13} />
                </button>
              </div>
              <div className="flex items-center gap-3">
                <ProgressBar value={skill.level} color={colors.bar} small className="flex-1" />
                <span className="text-sm font-bold text-slate-700 w-10 text-right">{skill.level}%</span>
              </div>
              {/* Target marker */}
              <div className="relative h-1 mt-1">
                <div className="absolute h-3 w-0.5 bg-slate-400 top-0" style={{ left: `${skill.target}%` }} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Edit modal */}
      <Modal isOpen={!!editSkill} onClose={() => setEdit(null)} title={`Edit: ${editSkill?.name}`} size="sm">
        {editSkill && (
          <div className="space-y-4">
            <div>
              <label className="label">Current Level: {editSkill.level}%</label>
              <input type="range" min={0} max={100} value={editSkill.level}
                onChange={e => setEdit({ ...editSkill, level: Number(e.target.value) })}
                className="w-full accent-primary-600" />
            </div>
            <div>
              <label className="label">Target Level: {editSkill.target}%</label>
              <input type="range" min={0} max={100} value={editSkill.target}
                onChange={e => setEdit({ ...editSkill, target: Number(e.target.value) })}
                className="w-full accent-green-600" />
            </div>
            <div className="flex gap-3">
              <button onClick={() => setEdit(null)} className="btn-outline flex-1">Cancel</button>
              <button onClick={() => { updateLevel(editSkill.id, editSkill.level); setEdit(null) }} className="btn-primary flex-1">Save</button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add modal */}
      <Modal isOpen={addOpen} onClose={() => setAddOpen(false)} title="Add New Skill" size="sm">
        <div className="space-y-4">
          <div>
            <label className="label">Skill Name</label>
            <input value={newSkill.name} onChange={e => setNew(p => ({ ...p, name: e.target.value }))}
              className="input" placeholder="e.g. React.js" />
          </div>
          <div>
            <label className="label">Category</label>
            <select value={newSkill.category} onChange={e => setNew(p => ({ ...p, category: e.target.value }))}
              className="input cursor-pointer">
              {['Technical', 'Academic', 'Soft Skills', 'Cognitive'].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Current Level: {newSkill.level}%</label>
            <input type="range" min={0} max={100} value={newSkill.level}
              onChange={e => setNew(p => ({ ...p, level: Number(e.target.value) }))}
              className="w-full accent-primary-600" />
          </div>
          <div className="flex gap-3">
            <button onClick={() => setAddOpen(false)} className="btn-outline flex-1">Cancel</button>
            <button onClick={addSkill} className="btn-primary flex-1">Add Skill</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
