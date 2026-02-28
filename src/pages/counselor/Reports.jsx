import React, { useState } from 'react'
import { Download, FileText, BarChart2, Users, TrendingUp } from 'lucide-react'
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import PageHeader from '@components/common/PageHeader'
import StatCard from '@components/common/StatCard'
import Badge from '@components/common/Badge'
import toast from 'react-hot-toast'

const streamDist = [
  { name: 'PCM',      value: 10, color: '#6366f1' },
  { name: 'PCB',      value: 5,  color: '#22c55e' },
  { name: 'Commerce', value: 7,  color: '#f59e0b' },
  { name: 'Arts',     value: 4,  color: '#f472b6' },
  { name: 'Other',    value: 2,  color: '#94a3b8' },
]

const outcomeData = [
  { name: 'Stream Selected',        count: 22 },
  { name: 'Career Shortlisted',     count: 17 },
  { name: 'College Shortlisted',    count: 12 },
  { name: 'Exam Registered',        count: 9  },
  { name: 'Admission Secured',      count: 3  },
]

const REPORT_TEMPLATES = [
  { id: 'individual',  label: 'Individual Student Report', desc: 'Comprehensive report for a single student including assessment results, career recommendations, and action plan.', icon: '👤' },
  { id: 'batch',       label: 'Batch Progress Report',    desc: 'Aggregate performance data across all assigned students.', icon: '👥' },
  { id: 'session',     label: 'Session Activity Report',  desc: 'Summary of all counselling sessions for a date range.', icon: '📅' },
  { id: 'outcome',     label: 'Outcome Analytics Report', desc: 'Track career guidance outcomes: stream selections, college admissions, etc.', icon: '📊' },
]

export default function Reports() {
  const generate = (type) => toast.success(`Generating "${type}" report…`)

  return (
    <div className="space-y-7">
      <PageHeader title="Reports & Analytics" subtitle="Generate and download detailed counselling reports" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Students"   value={28}  icon={<Users />}     color="text-primary-600" bg="bg-primary-50" />
        <StatCard title="Avg Score"        value="74%" icon={<TrendingUp />} color="text-green-600"   bg="bg-green-50" />
        <StatCard title="Sessions"         value={142} icon={<BarChart2 />}  color="text-purple-600"  bg="bg-purple-50" />
        <StatCard title="Reports Generated"value={18}  icon={<FileText />}   color="text-amber-600"   bg="bg-amber-50" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-4">Stream Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={streamDist} dataKey="value" cx="50%" cy="50%" outerRadius={70} label={({name,percent})=>`${name} ${Math.round(percent*100)}%`} labelLine={false}>
                {streamDist.map((e,i)=><Cell key={i} fill={e.color}/>)}
              </Pie>
              <Tooltip contentStyle={{borderRadius:'12px',border:'none',boxShadow:'0 4px 20px rgba(0,0,0,.1)'}}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-4">Counselling Outcomes</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={outcomeData} layout="vertical">
              <XAxis type="number" tick={{fontSize:10}} axisLine={false} tickLine={false}/>
              <YAxis type="category" dataKey="name" tick={{fontSize:10}} width={140} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{borderRadius:'12px',border:'none',boxShadow:'0 4px 20px rgba(0,0,0,.1)'}}/>
              <Bar dataKey="count" fill="#6366f1" radius={[0,6,6,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Report templates */}
      <div>
        <h3 className="font-semibold text-slate-800 mb-4">Generate Reports</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {REPORT_TEMPLATES.map(r => (
            <div key={r.id} className="card hover:card-hover transition-all flex items-start gap-4">
              <div className="text-3xl">{r.icon}</div>
              <div className="flex-1">
                <div className="font-semibold text-slate-800 text-sm">{r.label}</div>
                <p className="text-xs text-slate-500 mt-0.5">{r.desc}</p>
                <button onClick={()=>generate(r.label)} className="btn-outline text-xs mt-3 py-1.5">
                  <Download size={12}/> Generate PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
