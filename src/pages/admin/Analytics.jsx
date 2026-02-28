import React, { useState } from 'react'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts'
import PageHeader from '@components/common/PageHeader'
import StatCard from '@components/common/StatCard'
import Badge from '@components/common/Badge'
import { TrendingUp, Users, Star, Zap } from 'lucide-react'

const monthlyActive = [
  {m:'Aug',users:320},{m:'Sep',users:580},{m:'Oct',users:760},{m:'Nov',users:920},{m:'Dec',users:1080},{m:'Jan',users:1240},
]
const assessmentCompletion = [
  {name:'Psychometric',completed:820,dropped:120},{name:'Aptitude',completed:720,dropped:200},
  {name:'Interest',completed:910,dropped:50},
]
const planDist = [
  {name:'Free',value:680,color:'#94a3b8'},{name:'Basic',value:220,color:'#6366f1'},
  {name:'Pro',value:260,color:'#f59e0b'},{name:'Premium',value:80,color:'#8b5cf6'},
]
const topCareers = [
  {career:'Software Engineering',clicks:842},{career:'Data Science',clicks:634},
  {career:'Medicine (MBBS)',clicks:521},{career:'MBA / Management',clicks:418},{career:'Civil Services',clicks:310},
]
const retentionData = [
  {week:'W1',rate:100},{week:'W2',rate:78},{week:'W3',rate:62},{week:'W4',rate:55},
  {week:'W5',rate:48},{week:'W6',rate:44},{week:'W7',rate:41},{week:'W8',rate:39},
]

export default function AdminAnalytics() {
  const [range, setRange] = useState('6m')

  return (
    <div className="space-y-7">
      <PageHeader title="Platform Analytics" subtitle="Comprehensive usage and engagement metrics"
        actions={
          <div className="flex gap-1">
            {['7d','1m','3m','6m','1y'].map(r=>(
              <button key={r} onClick={()=>setRange(r)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${range===r?'bg-primary-600 text-white border-primary-600':'bg-white text-slate-600 border-slate-200 hover:border-primary-300'}`}>
                {r}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="MAU"      value="1,240"  icon={<Users/>}     color="text-primary-600" bg="bg-primary-50" trend="+30% YoY" positive/>
        <StatCard title="Sessions" value="3,480"  icon={<Zap/>}       color="text-amber-600"   bg="bg-amber-50"   trend="+18% MoM" positive/>
        <StatCard title="Avg NPS"  value="67"     icon={<Star/>}      color="text-green-600"   bg="bg-green-50"/>
        <StatCard title="Revenue"  value="₹4.2L"  icon={<TrendingUp/>}color="text-purple-600"  bg="bg-purple-50" trend="+22% MoM" positive/>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-4">Monthly Active Users</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={monthlyActive}>
              <defs><linearGradient id="mauG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
              <XAxis dataKey="m" tick={{fontSize:11}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{borderRadius:'12px',border:'none',boxShadow:'0 4px 20px rgba(0,0,0,.1)'}}/>
              <Area type="monotone" dataKey="users" stroke="#6366f1" strokeWidth={2.5} fill="url(#mauG)" dot={{r:4,fill:'#6366f1'}}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-4">Revenue by Plan</h3>
          <div className="flex gap-4 items-center">
            <ResponsiveContainer width="50%" height={180}>
              <PieChart>
                <Pie data={planDist} dataKey="value" cx="50%" cy="50%" innerRadius={45} outerRadius={80}>
                  {planDist.map((e,i)=><Cell key={i} fill={e.color}/>)}
                </Pie>
                <Tooltip contentStyle={{borderRadius:'12px',border:'none'}}/>
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {planDist.map(p=>(
                <div key={p.name} className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full" style={{backgroundColor:p.color}}/>
                  <span className="text-slate-600">{p.name}</span>
                  <span className="font-bold text-slate-800 ml-auto">{p.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-4">Assessment Completion</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={assessmentCompletion}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
              <XAxis dataKey="name" tick={{fontSize:11}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{borderRadius:'12px',border:'none'}}/>
              <Legend/>
              <Bar dataKey="completed" fill="#22c55e" radius={[4,4,0,0]} name="Completed"/>
              <Bar dataKey="dropped"   fill="#f87171" radius={[4,4,0,0]} name="Dropped"/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-4">User Retention (8-week)</h3>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={retentionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
              <XAxis dataKey="week" tick={{fontSize:11}} axisLine={false} tickLine={false}/>
              <YAxis domain={[0,100]} tick={{fontSize:11}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{borderRadius:'12px',border:'none'}} formatter={v=>[`${v}%`,'Retention']}/>
              <Line type="monotone" dataKey="rate" stroke="#f59e0b" strokeWidth={2.5} dot={{r:4,fill:'#f59e0b'}}/>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3 className="font-semibold text-slate-800 mb-4">Top Explored Careers</h3>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={topCareers} layout="vertical">
            <XAxis type="number" tick={{fontSize:10}} axisLine={false} tickLine={false}/>
            <YAxis type="category" dataKey="career" tick={{fontSize:11}} width={160} axisLine={false} tickLine={false}/>
            <Tooltip contentStyle={{borderRadius:'12px',border:'none'}}/>
            <Bar dataKey="clicks" fill="#6366f1" radius={[0,6,6,0]}/>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
