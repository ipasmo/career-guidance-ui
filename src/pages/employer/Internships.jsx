import React, { useState } from 'react'
import { Plus, Users, Star, Clock, MapPin, Briefcase, Edit2, Trash2 } from 'lucide-react'
import PageHeader from '@components/common/PageHeader'
import Badge from '@components/common/Badge'
import Modal from '@components/common/Modal'
import StatCard from '@components/common/StatCard'
import { cn } from '@utils/helpers'
import toast from 'react-hot-toast'

const INTERNSHIPS = [
  { id:1, title:'Summer Tech Internship 2025', department:'Engineering', seats:5, filled:3, duration:'2 months', stipend:'₹25,000/mo', start:'May 2025', status:'open', skills:['React','Python','SQL'], applicants:42, selected:3 },
  { id:2, title:'Data Analytics Programme',    department:'Analytics',   seats:3, filled:1, duration:'3 months', stipend:'₹20,000/mo', start:'Jun 2025', status:'open', skills:['Excel','SQL','Power BI'], applicants:28, selected:1 },
  { id:3, title:'Product Design Internship',   department:'Design',      seats:2, filled:2, duration:'4 months', stipend:'₹18,000/mo', start:'Feb 2025', status:'ongoing', skills:['Figma','UI/UX'], applicants:55, selected:2 },
  { id:4, title:'Winter Coding Camp 2024',     department:'Engineering', seats:8, filled:8, duration:'6 weeks',  stipend:'₹15,000/mo', start:'Dec 2024', status:'closed', skills:['Java','DSA'],  applicants:78, selected:8 },
]

const STATUS_COLOR = { open:'success', ongoing:'primary', closed:'slate' }

export default function Internships() {
  const [programs, setPrograms] = useState(INTERNSHIPS)
  const [addOpen, setAdd]       = useState(false)
  const [form, setForm]         = useState({ title:'', department:'', seats:'', duration:'', stipend:'', start:'', skills:'' })

  const del = (id) => { setPrograms(p => p.filter(i => i.id !== id)); toast.success('Programme removed') }
  const add = () => {
    if (!form.title.trim()) return toast.error('Title required')
    setPrograms(p => [...p, {
      ...form, id: Date.now(), filled:0, status:'open',
      applicants:0, selected:0, seats: Number(form.seats)||1,
      skills: form.skills.split(',').map(s=>s.trim()).filter(Boolean)
    }])
    setAdd(false)
    setForm({ title:'', department:'', seats:'', duration:'', stipend:'', start:'', skills:'' })
    toast.success('Internship programme created!')
  }

  const openCount    = programs.filter(p => p.status==='open').length
  const ongoingCount = programs.filter(p => p.status==='ongoing').length
  const totalSeats   = programs.reduce((s,p) => s + Number(p.seats),0)
  const totalSelected= programs.reduce((s,p) => s + p.selected,0)

  return (
    <div className="space-y-6">
      <PageHeader title="Internship Programs" subtitle="Create and manage your internship cohorts"
        actions={<button onClick={()=>setAdd(true)} className="btn-primary text-sm"><Plus size={15}/>New Programme</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Open Programmes" value={openCount}     icon={<Briefcase/>} color="text-primary-600" bg="bg-primary-50"/>
        <StatCard title="Ongoing"         value={ongoingCount}  icon={<Clock/>}     color="text-green-600"   bg="bg-green-50"/>
        <StatCard title="Total Seats"     value={totalSeats}    icon={<Users/>}     color="text-purple-600"  bg="bg-purple-50"/>
        <StatCard title="Interns Selected"value={totalSelected} icon={<Star/>}      color="text-amber-600"   bg="bg-amber-50"/>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {programs.map(prog=>(
          <div key={prog.id} className={cn('card hover:card-hover transition-all group border-t-4',
            prog.status==='open'?'border-t-green-400':prog.status==='ongoing'?'border-t-primary-400':'border-t-slate-200')}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h3 className="font-semibold text-slate-800 text-sm">{prog.title}</h3>
                  <Badge variant={STATUS_COLOR[prog.status]||'slate'} size="sm">{prog.status}</Badge>
                </div>
                <div className="text-xs text-slate-500">{prog.department} · {prog.duration} · Starts {prog.start}</div>
                <div className="text-sm font-semibold text-primary-600 mt-1">{prog.stipend}</div>
              </div>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 text-slate-400 hover:text-primary-600 rounded-lg"><Edit2 size={13}/></button>
                <button onClick={()=>del(prog.id)} className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg"><Trash2 size={13}/></button>
              </div>
            </div>

            {/* Seat fill bar */}
            <div className="mt-3">
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>Seats filled: {prog.filled}/{prog.seats}</span>
                <span>{Math.round((prog.filled/prog.seats)*100)}%</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div style={{width:`${(prog.filled/prog.seats)*100}%`}} className="h-full bg-primary-500 rounded-full"/>
              </div>
            </div>

            <div className="flex flex-wrap gap-1 mt-3">
              {prog.skills.map(s=><Badge key={s} variant="slate" size="sm">{s}</Badge>)}
            </div>
            <div className="mt-3 text-xs text-slate-400">
              {prog.applicants} applicants · {prog.selected} selected
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={addOpen} onClose={()=>setAdd(false)} title="Create Internship Programme" size="md">
        <div className="space-y-4">
          {[['Programme Title','title','text'],['Department','department','text'],['Number of Seats','seats','number'],['Duration','duration','text'],['Monthly Stipend','stipend','text'],['Start Date','start','text'],['Required Skills (comma-sep)','skills','text']].map(([label,key,type])=>(
            <div key={key}><label className="label">{label}</label>
              <input type={type} className="input" value={form[key]} onChange={e=>setForm(p=>({...p,[key]:e.target.value}))}/>
            </div>
          ))}
          <div className="flex gap-3">
            <button onClick={()=>setAdd(false)} className="btn-outline flex-1">Cancel</button>
            <button onClick={add} className="btn-primary flex-1">Create Programme</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
