import React, { useState } from 'react'
import { Plus, Edit2, Trash2, BookOpen, Briefcase, GraduationCap, Layers } from 'lucide-react'
import PageHeader from '@components/common/PageHeader'
import Badge from '@components/common/Badge'
import Tabs from '@components/common/Tabs'
import Modal from '@components/common/Modal'
import { STREAMS, CAREERS, DEGREES } from '@data/academicData'
import toast from 'react-hot-toast'

const TABS = [
  { id: 'streams',  label: 'Streams' },
  { id: 'careers',  label: 'Careers' },
  { id: 'degrees',  label: 'Degrees' },
]

function ContentRow({ icon, title, meta, onEdit, onDelete }) {
  return (
    <div className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-xl group transition-colors">
      <div className="w-9 h-9 rounded-xl bg-primary-50 flex items-center justify-center text-lg flex-shrink-0">{icon}</div>
      <div className="flex-1">
        <div className="font-medium text-slate-800 text-sm">{title}</div>
        {meta && <div className="text-xs text-slate-400">{meta}</div>}
      </div>
      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={onEdit} className="p-1.5 text-slate-400 hover:text-primary-600 rounded-lg"><Edit2 size={13}/></button>
        <button onClick={onDelete} className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg"><Trash2 size={13}/></button>
      </div>
    </div>
  )
}

export default function AdminContent() {
  const [tab, setTab]     = useState('streams')
  const [addOpen, setAdd] = useState(false)

  const del = (name) => toast.success(`"${name}" removed`)
  const edit= (name) => toast.success(`Editing "${name}"`)

  return (
    <div className="space-y-5">
      <PageHeader title="Content Management" subtitle="Manage streams, careers, degrees and more"
        actions={<button onClick={()=>setAdd(true)} className="btn-primary text-sm"><Plus size={15}/>Add Entry</button>}
      />
      <Tabs tabs={TABS} activeTab={tab} onChange={setTab}/>

      <div className="card divide-y divide-slate-100">
        {tab === 'streams' && STREAMS.map(s=>(
          <ContentRow key={s.id} icon={s.icon} title={s.name} meta={`${s.subjects?.length||0} subjects · ${s.careers?.length||0} career paths`}
            onEdit={()=>edit(s.name)} onDelete={()=>del(s.name)}/>
        ))}
        {tab === 'careers' && CAREERS.map(c=>(
          <ContentRow key={c.id} icon="💼" title={c.title} meta={`Avg: ${c.avgSalary ? `₹${c.avgSalary/100000}L` : 'N/A'} · Demand: ${c.demand||'N/A'}`}
            onEdit={()=>edit(c.title)} onDelete={()=>del(c.title)}/>
        ))}
        {tab === 'degrees' && DEGREES.map(d=>(
          <ContentRow key={d.id} icon="🎓" title={d.name} meta={`${d.duration} · ${d.streams?.join(', ')}`}
            onEdit={()=>edit(d.name)} onDelete={()=>del(d.name)}/>
        ))}
      </div>

      <Modal isOpen={addOpen} onClose={()=>setAdd(false)} title={`Add ${tab.slice(0,-1)}`} size="sm">
        <div className="space-y-4">
          <div><label className="label">Name</label><input className="input" placeholder="Enter name..."/></div>
          <div><label className="label">Description</label><textarea className="input min-h-[80px]" placeholder="Enter description..."/></div>
          <div className="flex gap-3">
            <button onClick={()=>setAdd(false)} className="btn-outline flex-1">Cancel</button>
            <button onClick={()=>{setAdd(false);toast.success('Added!')}} className="btn-primary flex-1">Save</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
