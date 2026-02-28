import React from 'react'
import { Link } from 'react-router-dom'
import { User, TrendingUp, BookOpen, Calendar, ChevronRight, CheckCircle, Clock } from 'lucide-react'
import { RadialBarChart, RadialBar, PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import PageHeader from '@components/common/PageHeader'
import StatCard from '@components/common/StatCard'
import ProgressBar from '@components/common/ProgressBar'
import Badge from '@components/common/Badge'
import Timeline from '@components/common/Timeline'

const child = {
  name: 'Aanya Sharma',
  grade: '11th',
  stream: 'PCM',
  school: 'Delhi Public School',
  avatar: null,
  overallProgress: 72,
}

const assessmentBreakdown = [
  { name: 'Psychometric', value: 82, color: '#6366f1' },
  { name: 'Aptitude',     value: 76, color: '#22c55e' },
  { name: 'Interest',     value: 90, color: '#f59e0b' },
]

const milestones = [
  { id:1, title:'Stream Selection',     description:'Chose PCM after assessment', date:'Aug 2024', status:'completed' },
  { id:2, title:'Initial Assessment',   description:'Completed 3 of 5 sections',  date:'Sep 2024', status:'completed' },
  { id:3, title:'JEE Registration',     description:'Registration before Dec',     date:'Nov 2024', status:'active' },
  { id:4, title:'Mock Test Series',     description:'10 mocks planned',            date:'Jan 2025', status:'upcoming' },
  { id:5, title:'JEE Main Attempt',     description:'Scheduled',                   date:'Apr 2025', status:'upcoming' },
]

const sessions = [
  { counselor: 'Dr. Priya Sharma',   date: 'Dec 14 · 4:00 PM', topic: 'JEE Preparation Strategy',   status: 'upcoming' },
  { counselor: 'Mr. Rahul Gupta',    date: 'Nov 28 · 5:00 PM', topic: 'Career Roadmap Discussion',   status: 'completed' },
]

export default function ParentDashboard() {
  return (
    <div className="space-y-7">
      <PageHeader title="Parent Dashboard" subtitle={`Monitoring ${child.name}'s academic journey`} />

      {/* Child info card */}
      <div className="card bg-gradient-to-r from-primary-50 to-purple-50 border-primary-200">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-primary-200 flex items-center justify-center text-2xl font-bold text-primary-700">
            {child.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="flex-1">
            <h2 className="font-bold text-slate-800 text-lg">{child.name}</h2>
            <p className="text-sm text-slate-500">{child.grade} Grade · {child.stream} · {child.school}</p>
            <div className="flex gap-2 mt-1.5">
              <Badge variant="primary" size="sm">{child.grade}</Badge>
              <Badge variant="purple" size="sm">{child.stream}</Badge>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-extrabold text-primary-600">{child.overallProgress}%</div>
            <div className="text-xs text-slate-500">Overall Progress</div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Assessments"   value="3/5 done"  icon={<BookOpen />}   color="text-primary-600" bg="bg-primary-50" />
        <StatCard title="Avg Score"     value="82%"       icon={<TrendingUp />} color="text-green-600"   bg="bg-green-50"   trend="+4% this month" positive />
        <StatCard title="Counselling"   value="2 sessions"icon={<User />}       color="text-purple-600"  bg="bg-purple-50" />
        <StatCard title="Exams Tracked" value="5"         icon={<Calendar />}   color="text-amber-600"   bg="bg-amber-50" />
      </div>

      {/* Charts + timeline */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Assessment breakdown */}
        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-4">Assessment Performance</h3>
          <div className="space-y-3">
            {assessmentBreakdown.map(item => (
              <div key={item.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600 font-medium">{item.name}</span>
                  <span className="font-bold" style={{ color: item.color }}>{item.value}%</span>
                </div>
                <ProgressBar value={item.value} color={item.name === 'Psychometric' ? 'primary' : item.name === 'Aptitude' ? 'green' : 'amber'} />
              </div>
            ))}
          </div>
        </div>

        {/* Journey milestones */}
        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-4">Journey Milestones</h3>
          <Timeline items={milestones} />
        </div>
      </div>

      {/* Recent sessions */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-800">Counselling Sessions</h3>
          <Link to="/parent/progress" className="text-xs text-primary-600 hover:underline flex items-center gap-1">
            View all <ChevronRight size={12} />
          </Link>
        </div>
        <div className="space-y-3">
          {sessions.map((s, i) => (
            <div key={i} className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl">
              <div className="w-9 h-9 rounded-xl bg-primary-100 flex items-center justify-center">
                <User size={16} className="text-primary-600" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-slate-800 text-sm">{s.topic}</div>
                <div className="text-xs text-slate-500">{s.counselor} · {s.date}</div>
              </div>
              <Badge variant={s.status === 'completed' ? 'success' : 'primary'} size="sm">{s.status}</Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
