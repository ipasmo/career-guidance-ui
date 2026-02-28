import React, { useState } from 'react'
import { Plus, Edit2, Trash2, Star, MapPin, ExternalLink } from 'lucide-react'
import PageHeader from '@components/common/PageHeader'
import SearchInput from '@components/common/SearchInput'
import FilterBar from '@components/common/FilterBar'
import Badge from '@components/common/Badge'
import Modal from '@components/common/Modal'
import { INSTITUTIONS } from '@data/academicData'
import toast from 'react-hot-toast'

const TYPES = ['All','IIT','NIT','IIIT','Private','Government','Deemed']

export default function AdminInstitutions() {
  const [search, setSearch] = useState('')
  const [type, setType]     = useState('All')
  const [addOpen, setAdd]   = useState(false)

  const filtered = INSTITUTIONS.filter(inst =>
    (!search || inst.name.toLowerCase().includes(search.toLowerCase())) &&
    (type === 'All' || inst.type === type)
  )

  return (
    <div className="space-y-5">
      <PageHeader title="Institutions" subtitle={`Manage ${INSTITUTIONS.length} colleges and universities`}
        actions={<button onClick={()=>setAdd(true)} className="btn-primary text-sm"><Plus size={15}/>Add Institution</button>}
      />
      <div className="card space-y-3">
        <SearchInput value={search} onChange={setSearch} placeholder="Search institutions..."/>
        <div className="flex flex-wrap gap-2">
          <span className="text-xs font-medium text-slate-500 self-center">Type:</span>
          <FilterBar options={TYPES} value={type} onChange={setType}/>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(inst=>(
          <div key={inst.id} className="card hover:card-hover transition-all group">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold text-slate-800 text-sm">{inst.name}</h3>
                  <Badge variant="primary" size="sm">{inst.type}</Badge>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                  <MapPin size={10}/>{inst.location}
                </div>
                <div className="flex items-center gap-1 text-xs text-amber-600 mt-0.5">
                  <Star size={10} className="fill-amber-500"/>{inst.rating || '4.2'} · NIRF #{inst.nirfRank||'N/A'}
                </div>
              </div>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 text-slate-400 hover:text-primary-600 rounded-lg"><Edit2 size={13}/></button>
                <button onClick={()=>toast.error('Deleted')} className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg"><Trash2 size={13}/></button>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1">
              {inst.programs?.slice(0,3).map(p=><Badge key={p} variant="slate" size="sm">{p}</Badge>)}
            </div>
            <div className="mt-3 text-xs text-slate-500">
              Avg Fees: <span className="text-slate-700 font-medium">{inst.avgFees || '₹2–8L / year'}</span>
              &nbsp;·&nbsp; Placement: <span className="text-green-600 font-medium">{inst.placementRate || '92%'}</span>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={addOpen} onClose={()=>setAdd(false)} title="Add Institution" size="md">
        <div className="space-y-4">
          {[['Institution Name','text'],['Location','text'],['Type','select'],['Website','url'],['NIRF Rank','number']].map(([label,type])=>(
            <div key={label}>
              <label className="label">{label}</label>
              {type==='select'
                ? <select className="input cursor-pointer">{TYPES.filter(t=>t!=='All').map(t=><option key={t}>{t}</option>)}</select>
                : <input type={type} className="input"/>
              }
            </div>
          ))}
          <div className="flex gap-3">
            <button onClick={()=>setAdd(false)} className="btn-outline flex-1">Cancel</button>
            <button onClick={()=>{setAdd(false);toast.success('Institution added!')}} className="btn-primary flex-1">Save</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
