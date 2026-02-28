import React from 'react'
import { Users, GraduationCap, Briefcase, TrendingUp, ChevronRight, Activity, Server, AlertCircle } from 'lucide-react'
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { Link } from 'react-router-dom'
import PageHeader from '@components/common/PageHeader'
import StatCard from '@components/common/StatCard'
import Badge from '@components/common/Badge'

const userGrowth = [
  {m:'Jul',students:120,counselors:8},{m:'Aug',students:210,counselors:12},{m:'Sep',students:380,counselors:18},
  {m:'Oct',students:520,counselors:22},{m:'Nov',students:710,counselors:28},{m:'Dec',students:950,counselors:35},
  {m:'Jan',students:1240,counselors:42},
]

const recentActivity = [
  { user:'Aanya Sharma',   action:'Completed Assessment',        time:'5 min ago',   type:'success' },
  { user:'Dr. Priya',      action:'Scheduled new session',       time:'12 min ago',  type:'info'    },
  { user:'System',         action:'Daily DB backup completed',   time:'1 hr ago',    type:'success' },
  { user:'Rahul Verma',    action:'Account flagged for review',  time:'2 hrs ago',   type:'warning' },
  { user:'TechCorp Inc.',  action:'Posted new job listing',      time:'3 hrs ago',   type:'info'    },
]

const TYPE_COLORS = { success:'text-green-600 bg-green-50', info:'text-blue-600 bg-blue-50', warning:'text-amber-600 bg-amber-50' }

export default function AdminDashboard() {
  return (
    <div className="space-y-7">
      <PageHeader title="Admin Dashboard" subtitle="Platform overview and key metrics" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Students"   value="1,240"  icon={<Users />}         color="text-primary-600" bg="bg-primary-50" trend="+15% MoM" positive />
        <StatCard title="Counselors"       value="42"     icon={<GraduationCap />}  color="text-green-600"   bg="bg-green-50"   trend="+7 this month" positive />
        <StatCard title="Institutions"     value="186"    icon={<Briefcase />}       color="text-purple-600"  bg="bg-purple-50" />
        <StatCard title="Revenue (MRR)"    value="₹4.2L"  icon={<TrendingUp />}     color="text-amber-600"   bg="bg-amber-50"  trend="+22% MoM" positive />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-4">User Growth</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={userGrowth}>
              <defs>
                <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
              <XAxis dataKey="m" tick={{fontSize:11}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{borderRadius:'12px',border:'none',boxShadow:'0 4px 20px rgba(0,0,0,.1)'}}/>
              <Area type="monotone" dataKey="students" stroke="#6366f1" strokeWidth={2.5} fill="url(#sg)"/>
              <Area type="monotone" dataKey="counselors" stroke="#22c55e" strokeWidth={2} fill="none"/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <Activity size={15} className="text-green-500"/> System Status
          </h3>
          <div className="space-y-3">
            {[['API Server','99.98% uptime','success'],['Database','Healthy','success'],['AI Engine','Operational','success'],['CDN','Degraded','warning'],['Email Service','Operational','success']].map(([svc,status,t])=>(
              <div key={svc} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <Server size={13} className="text-slate-400"/>{svc}
                </div>
                <Badge variant={t==='success'?'success':t==='warning'?'amber':'danger'} size="sm">{status}</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-800">Recent Platform Activity</h3>
          <Link to="/admin/analytics" className="text-xs text-primary-600 hover:underline flex items-center gap-1">Full log <ChevronRight size={12}/></Link>
        </div>
        <div className="space-y-2">
          {recentActivity.map((a,i)=>(
            <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${TYPE_COLORS[a.type]}`}>
                {a.user[0]}
              </div>
              <div className="flex-1">
                <span className="text-sm font-medium text-slate-800">{a.user}</span>
                <span className="text-sm text-slate-500"> – {a.action}</span>
              </div>
              <span className="text-xs text-slate-400 flex-shrink-0">{a.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
