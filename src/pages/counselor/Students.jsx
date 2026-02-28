import React, { useState, useMemo } from 'react'
import { Eye, MessageCircle, Plus } from 'lucide-react'
import PageHeader from '@components/common/PageHeader'
import DataTable from '@components/common/DataTable'
import Badge from '@components/common/Badge'
import Avatar from '@components/common/Avatar'
import SearchInput from '@components/common/SearchInput'
import FilterBar from '@components/common/FilterBar'

const STUDENTS = [
  { id:1, name:'Aanya Sharma',  grade:'11th', stream:'PCM',       school:'DPS RK Puram',  score:82, sessions:5, status:'active' },
  { id:2, name:'Rohan Verma',   grade:'12th', stream:'Commerce',  school:'Modern School', score:71, sessions:3, status:'needs_attention' },
  { id:3, name:'Priya Nair',    grade:'10th', stream:'-',         school:'Springfield',   score:65, sessions:2, status:'active' },
  { id:4, name:'Aman Singh',    grade:'12th', stream:'PCB',       school:'St. Columba',   score:58, sessions:4, status:'at_risk' },
  { id:5, name:'Divya Mehta',   grade:'11th', stream:'Commerce',  school:'Carmel Convent',score:77, sessions:3, status:'active' },
  { id:6, name:'Kartik Arora',  grade:'12th', stream:'PCM',       school:'DPS Mathura Rd',score:89, sessions:6, status:'active' },
  { id:7, name:'Sneha Reddy',   grade:'10th', stream:'-',         school:'Hyderabad PS',  score:60, sessions:1, status:'new' },
]

const STATUS_OPTIONS = ['All','active','needs_attention','at_risk','new']
const GRADE_OPTIONS  = ['All','10th','11th','12th']

const STATUS_COLORS  = { active:'success', needs_attention:'amber', at_risk:'danger', new:'primary' }

const columns = [
  { key:'name',     label:'Student',   render:(v,row) => <div className="flex items-center gap-2"><Avatar name={v} size="sm"/><span className="font-medium text-slate-800">{v}</span></div> },
  { key:'grade',    label:'Grade',     className:'text-center' },
  { key:'stream',   label:'Stream',    className:'text-center' },
  { key:'school',   label:'School',    className:'hidden sm:table-cell' },
  { key:'score',    label:'Score',     className:'text-center', render: v => <span className="font-bold text-primary-600">{v}%</span> },
  { key:'sessions', label:'Sessions',  className:'text-center' },
  { key:'status',   label:'Status',    render: v => <Badge variant={STATUS_COLORS[v]||'slate'} size="sm">{v.replace('_',' ')}</Badge> },
  { key:'actions',  label:'',          render:(_, row) => (
    <div className="flex items-center gap-1">
      <button className="p-1.5 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"><Eye size={14}/></button>
      <button className="p-1.5 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"><MessageCircle size={14}/></button>
    </div>
  )},
]

export default function CounselorStudents() {
  const [search, setSearch]   = useState('')
  const [status, setStatus]   = useState('All')
  const [grade, setGrade]     = useState('All')

  const filtered = useMemo(() => {
    let list = [...STUDENTS]
    if (search)          list = list.filter(s => s.name.toLowerCase().includes(search.toLowerCase()))
    if (status !== 'All')list = list.filter(s => s.status === status)
    if (grade  !== 'All')list = list.filter(s => s.grade === grade)
    return list
  }, [search, status, grade])

  return (
    <div className="space-y-5">
      <PageHeader title="My Students" subtitle={`${STUDENTS.length} students assigned to you`}
        actions={<button className="btn-primary text-sm"><Plus size={15}/> Add Student</button>}
      />
      <div className="card space-y-3">
        <SearchInput value={search} onChange={setSearch} placeholder="Search students..." />
        <div className="flex flex-wrap gap-2">
          <span className="text-xs font-medium text-slate-500 self-center">Status:</span>
          <FilterBar options={STATUS_OPTIONS} value={status} onChange={setStatus}/>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="text-xs font-medium text-slate-500 self-center">Grade:</span>
          <FilterBar options={GRADE_OPTIONS} value={grade} onChange={setGrade}/>
        </div>
      </div>
      <div className="card p-0 overflow-hidden">
        <DataTable columns={columns} data={filtered} />
      </div>
    </div>
  )
}
