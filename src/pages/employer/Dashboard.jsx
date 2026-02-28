import React from 'react'
import { Briefcase, Users, TrendingUp, Clock, ChevronRight, Eye } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { Link } from 'react-router-dom'
import { useAuth } from '@contexts/AuthContext'
import PageHeader from '@components/common/PageHeader'
import StatCard from '@components/common/StatCard'
import Badge from '@components/common/Badge'
import Avatar from '@components/common/Avatar'

const applicationTrend = [
  {m:'Aug',apps:12},{m:'Sep',apps:28},{m:'Oct',apps:42},{m:'Nov',apps:35},{m:'Dec',apps:54},{m:'Jan',apps:67},
]

const recentApplications = [
  { name:'Aanya Sharma',role:'Software Engineer Intern',college:'IIT Delhi', grade:'B.Tech 3rd Year', match:92, status:'shortlisted' },
  { name:'Rohan Kumar',  role:'Data Analyst Intern',     college:'NIT Trichy', grade:'B.Tech Final', match:87, status:'under_review' },
  { name:'Priya Singh',  role:'Software Engineer Intern',college:'BITS Pilani',grade:'B.Tech 3rd Year',match:84,status:'shortlisted' },
  { name:'Aman Gupta',   role:'Product Intern',          college:'IIT Bombay', grade:'B.Tech Final', match:79, status:'rejected' },
]

const activeJobs = [
  { title:'Software Engineer Intern', apps:23, views:142, status:'active' },
  { title:'Data Science Intern',      apps:18, views:98,  status:'active' },
  { title:'Full-Stack Developer',     apps:11, views:76,  status:'active' },
  { title:'Product Manager (Full)',   apps:8,  views:61,  status:'paused' },
]

const STATUS_COLOR = { shortlisted:'success', under_review:'primary', rejected:'danger' }

export default function EmployerDashboard() {
  const { user } = useAuth()
  return (
    <div className="space-y-7">
      <PageHeader title={user?.companyName || 'Employer Dashboard'} subtitle="Manage your job listings and candidate pipeline" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Active Listings" value={4}   icon={<Briefcase/>}  color="text-primary-600" bg="bg-primary-50"/>
        <StatCard title="Total Applicants"value={60}  icon={<Users/>}      color="text-green-600"   bg="bg-green-50"   trend="+12 this week" positive/>
        <StatCard title="Shortlisted"     value={18}  icon={<TrendingUp/>} color="text-amber-600"   bg="bg-amber-50"/>
        <StatCard title="Avg Match Score" value="83%" icon={<Clock/>}      color="text-purple-600"  bg="bg-purple-50"/>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-4">Application Trend</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={applicationTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
              <XAxis dataKey="m" tick={{fontSize:11}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{borderRadius:'12px',border:'none',boxShadow:'0 4px 20px rgba(0,0,0,.1)'}}/>
              <Bar dataKey="apps" fill="#6366f1" radius={[6,6,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800">Active Job Listings</h3>
            <Link to="/employer/job-listings" className="text-xs text-primary-600 hover:underline flex items-center gap-1">
              Manage <ChevronRight size={12}/>
            </Link>
          </div>
          <div className="space-y-2">
            {activeJobs.map((j,i)=>(
              <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                <div className="flex-1">
                  <div className="font-medium text-slate-800 text-sm">{j.title}</div>
                  <div className="text-xs text-slate-500">{j.apps} applicants · {j.views} views</div>
                </div>
                <Badge variant={j.status==='active'?'success':'amber'} size="sm">{j.status}</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-800">Recent Applications</h3>
          <Link to="/employer/job-listings" className="text-xs text-primary-600 hover:underline flex items-center gap-1">
            View all <ChevronRight size={12}/>
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr>
              <th className="table-head text-left">Candidate</th>
              <th className="table-head text-left hidden sm:table-cell">Role</th>
              <th className="table-head text-center">AI Match</th>
              <th className="table-head text-center">Status</th>
              <th className="table-head"></th>
            </tr></thead>
            <tbody>
              {recentApplications.map((a,i)=>(
                <tr key={i} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="table-cell">
                    <div className="flex items-center gap-2">
                      <Avatar name={a.name} size="sm"/>
                      <div>
                        <div className="font-medium text-slate-800">{a.name}</div>
                        <div className="text-xs text-slate-400">{a.college}</div>
                      </div>
                    </div>
                  </td>
                  <td className="table-cell hidden sm:table-cell text-slate-600">{a.role}</td>
                  <td className="table-cell text-center">
                    <span className={`font-bold ${a.match>=85?'text-green-600':a.match>=70?'text-amber-600':'text-slate-500'}`}>{a.match}%</span>
                  </td>
                  <td className="table-cell text-center">
                    <Badge variant={STATUS_COLOR[a.status]||'slate'} size="sm">{a.status.replace('_',' ')}</Badge>
                  </td>
                  <td className="table-cell">
                    <button className="p-1.5 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg"><Eye size={13}/></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
