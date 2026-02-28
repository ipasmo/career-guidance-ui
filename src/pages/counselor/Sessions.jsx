import React, { useState } from 'react'
import { Plus, Video, Phone, MessageCircle, Clock, Check, X, Edit2 } from 'lucide-react'
import PageHeader from '@components/common/PageHeader'
import Badge from '@components/common/Badge'
import Modal from '@components/common/Modal'
import Avatar from '@components/common/Avatar'
import { cn } from '@utils/helpers'

const SESSIONS = [
  { id:1, student:'Aanya Sharma', date:'2025-01-07', time:'4:00 PM', duration:45, type:'video',  topic:'JEE Strategy & Preparation',   status:'scheduled', notes:'' },
  { id:2, student:'Rohan Verma',  date:'2025-01-07', time:'5:30 PM', duration:30, type:'phone',  topic:'Career Pathway — Commerce',    status:'scheduled', notes:'' },
  { id:3, student:'Divya Mehta',  date:'2025-01-08', time:'11:00 AM',duration:60, type:'inperson',topic:'Stream Selection Discussion',  status:'scheduled', notes:'' },
  { id:4, student:'Aman Singh',   date:'2024-12-30', time:'3:00 PM', duration:45, type:'video',  topic:'Medical Entrance Prep',        status:'completed', notes:'Focused on NEET biology topics. Good progress on Zoology.' },
  { id:5, student:'Priya Nair',   date:'2024-12-28', time:'2:00 PM', duration:30, type:'video',  topic:'Interest Assessment Review',   status:'completed', notes:'Recommended Arts/Humanities. Very interested in Psychology.' },
]

const TYPE_ICONS = { video: Video, phone: Phone, inperson: MessageCircle }
const TYPE_COLORS= { video:'text-blue-600 bg-blue-50', phone:'text-green-600 bg-green-50', inperson:'text-purple-600 bg-purple-50' }

export default function Sessions() {
  const [tab, setTab]         = useState('upcoming')
  const [addOpen, setAddOpen] = useState(false)
  const [noteModal, setNote]  = useState(null)
  const [noteText, setNoteText] = useState('')

  const upcoming  = SESSIONS.filter(s => s.status === 'scheduled')
  const completed = SESSIONS.filter(s => s.status === 'completed')
  const display   = tab === 'upcoming' ? upcoming : completed

  const SessionCard = ({ s }) => {
    const Icon = TYPE_ICONS[s.type] || Video
    return (
      <div className="card hover:card-hover transition-all group">
        <div className="flex items-start gap-4">
          <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0', TYPE_COLORS[s.type])}>
            <Icon size={17} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-slate-800 text-sm">{s.topic}</span>
              <Badge variant={s.status === 'completed' ? 'success' : 'primary'} size="sm">{s.status}</Badge>
            </div>
            <div className="flex items-center gap-3 mt-1 text-xs text-slate-500 flex-wrap">
              <span className="flex items-center gap-1"><Clock size={10}/> {s.date} at {s.time}</span>
              <span>{s.duration} min</span>
              <div className="flex items-center gap-1"><Avatar name={s.student} size="xs"/>{s.student}</div>
            </div>
            {s.notes && <p className="mt-2 text-xs text-slate-600 bg-slate-50 rounded-lg p-2">{s.notes}</p>}
          </div>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {s.status === 'completed'
              ? <button onClick={() => { setNote(s); setNoteText(s.notes) }}
                  className="p-1.5 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                  <Edit2 size={13}/>
                </button>
              : <>
                  <button className="p-1.5 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"><Check size={13}/></button>
                  <button className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"><X size={13}/></button>
                </>
            }
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <PageHeader title="Counselling Sessions" subtitle="Manage your upcoming and past sessions"
        actions={<button onClick={()=>setAddOpen(true)} className="btn-primary text-sm"><Plus size={15}/>Schedule Session</button>}
      />

      {/* Tabs */}
      <div className="flex gap-2">
        {[['upcoming',`Upcoming (${upcoming.length})`],['completed',`Completed (${completed.length})`]].map(([id,label]) => (
          <button key={id} onClick={()=>setTab(id)}
            className={cn('px-4 py-2 rounded-xl text-sm font-medium transition-all border',
              tab===id ? 'bg-primary-600 text-white border-primary-600' : 'bg-white text-slate-600 border-slate-200 hover:border-primary-300')}>
            {label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {display.map(s => <SessionCard key={s.id} s={s}/>)}
        {display.length===0 && <div className="text-center py-12 text-slate-400">No sessions found</div>}
      </div>

      {/* Add session modal */}
      <Modal isOpen={addOpen} onClose={()=>setAddOpen(false)} title="Schedule New Session" size="md">
        <div className="space-y-4">
          {[['Student Name','text','e.g. Aanya Sharma'],['Topic','text','Session topic'],['Date','date',''],['Time','time',''],['Duration (min)','number','45']].map(([label,type,ph])=>(
            <div key={label}>
              <label className="label">{label}</label>
              <input type={type} className="input" placeholder={ph}/>
            </div>
          ))}
          <div>
            <label className="label">Session Type</label>
            <select className="input cursor-pointer">
              {['video','phone','inperson'].map(t=><option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="flex gap-3">
            <button onClick={()=>setAddOpen(false)} className="btn-outline flex-1">Cancel</button>
            <button onClick={()=>setAddOpen(false)} className="btn-primary flex-1">Schedule</button>
          </div>
        </div>
      </Modal>

      {/* Note modal */}
      <Modal isOpen={!!noteModal} onClose={()=>setNote(null)} title="Session Notes" size="sm">
        <div className="space-y-3">
          <textarea value={noteText} onChange={e=>setNoteText(e.target.value)}
            className="input min-h-[120px]" placeholder="Add session notes..."/>
          <div className="flex gap-3">
            <button onClick={()=>setNote(null)} className="btn-outline flex-1">Cancel</button>
            <button onClick={()=>setNote(null)} className="btn-primary flex-1">Save Notes</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
