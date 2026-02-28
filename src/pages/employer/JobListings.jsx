import React, { useState } from 'react'
import { Plus, Edit2, Trash2, Eye, Pause, Play, Users, MapPin, Clock } from 'lucide-react'
import PageHeader from '@components/common/PageHeader'
import Badge from '@components/common/Badge'
import Modal from '@components/common/Modal'
import { cn } from '@utils/helpers'
import toast from 'react-hot-toast'

const JOBS = [
  { id:1, title:'Software Engineer Intern',  type:'Internship',   location:'Bangalore · Hybrid', duration:'6 months', stipend:'₹25,000/mo', skills:['React','Node.js','Git'],           apps:23, views:142, status:'active',  posted:'Jan 2, 2025' },
  { id:2, title:'Data Science Intern',        type:'Internship',   location:'Remote',             duration:'3 months', stipend:'₹20,000/mo', skills:['Python','SQL','ML'],               apps:18, views:98,  status:'active',  posted:'Jan 5, 2025' },
  { id:3, title:'Full-Stack Developer',       type:'Full-time',    location:'Mumbai · On-site',   salary:'₹8–14 LPA',  skills:['React','Node.js','MongoDB','AWS'],                       apps:11, views:76,  status:'active',  posted:'Dec 28, 2024' },
  { id:4, title:'Product Manager',            type:'Full-time',    location:'Delhi · Hybrid',     salary:'₹12–20 LPA', skills:['Agile','Figma','Analytics'],                             apps:8,  views:61,  status:'paused',  posted:'Dec 20, 2024' },
  { id:5, title:'UI/UX Designer Intern',      type:'Internship',   location:'Remote',             duration:'4 months', stipend:'₹15,000/mo', skills:['Figma','Adobe XD','Prototyping'], apps:31, views:187, status:'closed', posted:'Nov 15, 2024' },
]

const STATUS_COLORS = { active:'success', paused:'amber', closed:'slate' }

function JobCard({ job, onEdit, onDelete, onToggle }) {
  const isActive = job.status === 'active'
  return (
    <div className={cn('card hover:card-hover transition-all group border-l-4',
      job.status==='active'?'border-l-green-400':job.status==='paused'?'border-l-amber-400':'border-l-slate-300')}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-slate-800">{job.title}</h3>
            <Badge variant={job.type==='Internship'?'primary':'purple'} size="sm">{job.type}</Badge>
            <Badge variant={STATUS_COLORS[job.status]} size="sm">{job.status}</Badge>
          </div>
          <div className="flex flex-wrap gap-3 mt-2 text-xs text-slate-500">
            <span className="flex items-center gap-1"><MapPin size={10}/>{job.location}</span>
            <span className="flex items-center gap-1"><Clock size={10}/>{job.duration || 'Permanent'}</span>
            <span className="text-primary-600 font-medium">{job.stipend || job.salary}</span>
          </div>
          <div className="flex flex-wrap gap-1 mt-2">
            {job.skills.map(s=><Badge key={s} variant="slate" size="sm">{s}</Badge>)}
          </div>
          <div className="mt-2 flex items-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1"><Users size={10}/>{job.apps} applications</span>
            <span className="flex items-center gap-1"><Eye size={10}/>{job.views} views</span>
            <span>Posted: {job.posted}</span>
          </div>
        </div>
        <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={()=>onEdit(job)} className="p-1.5 text-slate-400 hover:text-primary-600 rounded-lg"><Edit2 size={13}/></button>
          <button onClick={()=>onToggle(job)} className="p-1.5 text-slate-400 hover:text-amber-600 rounded-lg">
            {isActive ? <Pause size={13}/> : <Play size={13}/>}
          </button>
          <button onClick={()=>onDelete(job)} className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg"><Trash2 size={13}/></button>
        </div>
      </div>
    </div>
  )
}

const emptyForm = { title:'', type:'Internship', location:'', duration:'', stipend:'', skills:'', description:'' }

export default function JobListings() {
  const [jobs, setJobs]       = useState(JOBS)
  const [addOpen, setAdd]     = useState(false)
  const [form, setForm]       = useState(emptyForm)

  const toggle = (job) => {
    setJobs(p => p.map(j => j.id===job.id ? {...j, status: j.status==='active'?'paused':'active'} : j))
    toast.success(`Job ${job.status==='active'?'paused':'resumed'}`)
  }
  const del    = (job) => { setJobs(p => p.filter(j => j.id!==job.id)); toast.success('Job removed') }
  const add    = () => {
    if (!form.title.trim()) return toast.error('Title required')
    setJobs(p => [...p, { ...form, id: Date.now(), apps:0, views:0, status:'active', posted: new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}), skills: form.skills.split(',').map(s=>s.trim()).filter(Boolean) }])
    setAdd(false); setForm(emptyForm); toast.success('Job posted!')
  }

  return (
    <div className="space-y-5">
      <PageHeader title="Job Listings" subtitle={`${jobs.filter(j=>j.status==='active').length} active listings`}
        actions={<button onClick={()=>setAdd(true)} className="btn-primary text-sm"><Plus size={15}/>Post a Job</button>}
      />
      <div className="space-y-4">
        {jobs.map(job => (
          <JobCard key={job.id} job={job} onEdit={()=>toast.success('Edit coming soon')} onDelete={del} onToggle={toggle}/>
        ))}
      </div>

      <Modal isOpen={addOpen} onClose={()=>setAdd(false)} title="Post New Job / Internship" size="md">
        <div className="space-y-4">
          {[['Job Title','title','text','e.g. Software Engineer Intern'],['Location','location','text','e.g. Bangalore · Hybrid'],['Duration (Internship)','duration','text','e.g. 3 months'],['Stipend / Salary','stipend','text','e.g. ₹20,000/mo'],['Required Skills (comma-separated)','skills','text','React, Node.js, Python']].map(([label,key,type,ph])=>(
            <div key={key}><label className="label">{label}</label>
              <input type={type} className="input" placeholder={ph} value={form[key]} onChange={e=>setForm(p=>({...p,[key]:e.target.value}))}/>
            </div>
          ))}
          <div><label className="label">Type</label>
            <select className="input cursor-pointer" value={form.type} onChange={e=>setForm(p=>({...p,type:e.target.value}))}>
              {['Internship','Full-time','Part-time','Contract'].map(t=><option key={t}>{t}</option>)}
            </select>
          </div>
          <div><label className="label">Job Description</label>
            <textarea className="input min-h-[100px]" placeholder="Describe the role, responsibilities and requirements..." value={form.description} onChange={e=>setForm(p=>({...p,description:e.target.value}))}/>
          </div>
          <div className="flex gap-3">
            <button onClick={()=>setAdd(false)} className="btn-outline flex-1">Cancel</button>
            <button onClick={add} className="btn-primary flex-1">Post Job</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
