import React from 'react'
import { Users, Calendar, TrendingUp, Star, ChevronRight, MessageCircle, Clock } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { Link } from 'react-router-dom'
import { useAuth } from '@contexts/AuthContext'
import PageHeader from '@components/common/PageHeader'
import StatCard from '@components/common/StatCard'
import Badge from '@components/common/Badge'
import Avatar from '@components/common/Avatar'

const weeklyData = [
  { day: 'Mon', sessions: 4 }, { day: 'Tue', sessions: 6 }, { day: 'Wed', sessions: 3 },
  { day: 'Thu', sessions: 7 }, { day: 'Fri', sessions: 5 }, { day: 'Sat', sessions: 2 }, { day: 'Sun', sessions: 0 },
]

const recentStudents = [
  { name: 'Aanya Sharma',  grade: '11th', stream: 'PCM',      lastSession: '2 days ago',  status: 'active' },
  { name: 'Rohan Verma',   grade: '12th', stream: 'Commerce', lastSession: '1 week ago',  status: 'needs_attention' },
  { name: 'Priya Nair',    grade: '10th', stream: 'Undecided',lastSession: '3 days ago',  status: 'active' },
  { name: 'Aman Singh',    grade: '12th', stream: 'PCB',       lastSession: '2 weeks ago', status: 'at_risk' },
]

const upcomingSessions = [
  { student: 'Aanya Sharma', time: 'Today · 4:00 PM',    topic: 'JEE Strategy Review' },
  { student: 'Rohan Verma',  time: 'Today · 5:30 PM',    topic: 'Career Pathway Discussion' },
  { student: 'Divya Mehta',  time: 'Tomorrow · 11:00 AM',topic: 'Stream Selection' },
]

const statusBadge = { active: 'success', needs_attention: 'amber', at_risk: 'danger' }

export default function CounselorDashboard() {
  const { user } = useAuth()
  return (
    <div className="space-y-7">
      <PageHeader title={`Welcome, ${user?.name?.split(' ')[0] || 'Counselor'}!`}
        subtitle="Here's your counselling activity for today" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Students"  value={28}    icon={<Users />}    color="text-primary-600" bg="bg-primary-50" trend="+3 this month" positive />
        <StatCard title="Sessions Today"  value={4}     icon={<Calendar />} color="text-green-600"   bg="bg-green-50" />
        <StatCard title="Avg Rating"      value="4.8 ★" icon={<Star />}     color="text-amber-600"   bg="bg-amber-50" />
        <StatCard title="Total Sessions"  value={142}   icon={<Clock />}    color="text-purple-600"  bg="bg-purple-50" trend="+12 this week" positive />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Weekly session chart */}
        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-4">Sessions This Week</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,.1)' }} />
              <Bar dataKey="sessions" fill="#6366f1" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Upcoming sessions */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800">Upcoming Sessions</h3>
            <Link to="/counselor/sessions" className="text-xs text-primary-600 hover:underline flex items-center gap-1">
              View all <ChevronRight size={12} />
            </Link>
          </div>
          <div className="space-y-3">
            {upcomingSessions.map((s, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                <div className="w-9 h-9 rounded-xl bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-sm">
                  {s.student.split(' ').map(n=>n[0]).join('')}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-slate-800 text-sm">{s.student}</div>
                  <div className="text-xs text-slate-500">{s.time} · {s.topic}</div>
                </div>
                <button className="text-primary-600 hover:text-primary-700 transition-colors"><MessageCircle size={15} /></button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent students */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-800">Recent Students</h3>
          <Link to="/counselor/students" className="text-xs text-primary-600 hover:underline flex items-center gap-1">
            All students <ChevronRight size={12} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr>
              <th className="table-head text-left">Student</th>
              <th className="table-head">Grade</th>
              <th className="table-head">Stream</th>
              <th className="table-head">Last Session</th>
              <th className="table-head">Status</th>
            </tr></thead>
            <tbody>
              {recentStudents.map((s, i) => (
                <tr key={i} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="table-cell">
                    <div className="flex items-center gap-2">
                      <Avatar name={s.name} size="sm" />
                      <span className="font-medium text-slate-800">{s.name}</span>
                    </div>
                  </td>
                  <td className="table-cell text-center">{s.grade}</td>
                  <td className="table-cell text-center">{s.stream}</td>
                  <td className="table-cell text-center text-slate-500">{s.lastSession}</td>
                  <td className="table-cell text-center">
                    <Badge variant={statusBadge[s.status] || 'slate'} size="sm">
                      {s.status.replace('_', ' ')}
                    </Badge>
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
