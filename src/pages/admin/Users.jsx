import React, { useState, useMemo } from 'react'
import { Plus, Shield, Trash2, Edit2, MoreVertical } from 'lucide-react'
import PageHeader from '@components/common/PageHeader'
import DataTable from '@components/common/DataTable'
import Badge from '@components/common/Badge'
import Avatar from '@components/common/Avatar'
import SearchInput from '@components/common/SearchInput'
import FilterBar from '@components/common/FilterBar'
import Modal from '@components/common/Modal'
import toast from 'react-hot-toast'

const USERS = [
  { id:1,  name:'Aanya Sharma',   email:'aanya@email.com',    role:'student',   plan:'pro',    joined:'Jan 2025',  status:'active' },
  { id:2,  name:'Dr. Priya Kumar',email:'priya@guidance.com',  role:'counselor', plan:'pro',    joined:'Dec 2024',  status:'active' },
  { id:3,  name:'Rajesh Admin',   email:'rajesh@co.com',       role:'admin',     plan:'team',   joined:'Nov 2024',  status:'active' },
  { id:4,  name:'TechCorp Inc.',  email:'hr@techcorp.com',     role:'employer',  plan:'premium',joined:'Dec 2024',  status:'active' },
  { id:5,  name:'Rohan Verma',    email:'rohan@email.com',     role:'student',   plan:'free',   joined:'Jan 2025',  status:'active' },
  { id:6,  name:'Sneha Patel',    email:'sneha@email.com',     role:'parent',    plan:'free',   joined:'Jan 2025',  status:'inactive' },
  { id:7,  name:'Mr. Amit Rao',   email:'amit@school.edu',     role:'counselor', plan:'basic',  joined:'Oct 2024',  status:'active' },
  { id:8,  name:'Divya Mehta',    email:'divya@email.com',     role:'student',   plan:'pro',    joined:'Dec 2024',  status:'suspended' },
]

const ROLES = ['All','student','parent','counselor','employer','admin']
const STATUS_OPTIONS = ['All','active','inactive','suspended']
const ROLE_COLORS  = { student:'primary', parent:'green', counselor:'purple', employer:'amber', admin:'danger' }
const STATUS_COLORS= { active:'success', inactive:'slate', suspended:'danger' }
const PLAN_COLORS  = { free:'slate', basic:'primary', pro:'amber', premium:'purple', team:'green' }

const columns = [
  { key:'name',   label:'User',   render:(v,row)=><div className="flex items-center gap-2"><Avatar name={v} size="sm"/><div><div className="font-medium text-slate-800 text-sm">{v}</div><div className="text-xs text-slate-400">{row.email}</div></div></div> },
  { key:'role',   label:'Role',   render:v=><Badge variant={ROLE_COLORS[v]||'slate'} size="sm">{v}</Badge> },
  { key:'plan',   label:'Plan',   render:v=><Badge variant={PLAN_COLORS[v]||'slate'} size="sm">{v}</Badge> },
  { key:'joined', label:'Joined', className:'text-center hidden sm:table-cell' },
  { key:'status', label:'Status', render:v=><Badge variant={STATUS_COLORS[v]||'slate'} size="sm">{v}</Badge> },
  { key:'actions',label:'',       render:(_,row)=>(
    <div className="flex items-center gap-1">
      <button className="p-1.5 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"><Edit2 size={13}/></button>
      <button className="p-1.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"><Shield size={13}/></button>
      <button onClick={()=>toast.error('User deleted')} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={13}/></button>
    </div>
  )},
]

export default function AdminUsers() {
  const [search, setSearch]   = useState('')
  const [role,   setRole]     = useState('All')
  const [status, setStatus]   = useState('All')
  const [inviteOpen, setInvite]= useState(false)

  const filtered = useMemo(()=>{
    let list=[...USERS]
    if(search)        list=list.filter(u=>u.name.toLowerCase().includes(search.toLowerCase())||u.email.toLowerCase().includes(search.toLowerCase()))
    if(role!=='All')  list=list.filter(u=>u.role===role)
    if(status!=='All')list=list.filter(u=>u.status===status)
    return list
  },[search,role,status])

  return (
    <div className="space-y-5">
      <PageHeader title="User Management" subtitle={`${USERS.length} registered users`}
        actions={<button onClick={()=>setInvite(true)} className="btn-primary text-sm"><Plus size={15}/>Invite User</button>}
      />
      <div className="card space-y-3">
        <SearchInput value={search} onChange={setSearch} placeholder="Search by name or email..."/>
        <div className="flex flex-wrap gap-2">
          <span className="text-xs font-medium text-slate-500 self-center">Role:</span>
          <FilterBar options={ROLES} value={role} onChange={setRole}/>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="text-xs font-medium text-slate-500 self-center">Status:</span>
          <FilterBar options={STATUS_OPTIONS} value={status} onChange={setStatus}/>
        </div>
      </div>
      <div className="card p-0 overflow-hidden">
        <DataTable columns={columns} data={filtered}/>
      </div>

      <Modal isOpen={inviteOpen} onClose={()=>setInvite(false)} title="Invite User" size="sm">
        <div className="space-y-4">
          <div><label className="label">Email Address</label><input type="email" className="input" placeholder="user@email.com"/></div>
          <div><label className="label">Role</label><select className="input cursor-pointer">{ROLES.filter(r=>r!=='All').map(r=><option key={r}>{r}</option>)}</select></div>
          <div className="flex gap-3">
            <button onClick={()=>setInvite(false)} className="btn-outline flex-1">Cancel</button>
            <button onClick={()=>{setInvite(false);toast.success('Invitation sent!')}} className="btn-primary flex-1">Send Invite</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
