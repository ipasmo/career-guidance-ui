import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpen, Target, Award, TrendingUp, Brain, MapPin,
  ChevronRight, Zap, Clock, Star, ArrowRight
} from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, RadarChart, Radar,
  PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip, XAxis, YAxis
} from 'recharts'
import { useAuth } from '@contexts/AuthContext'
import { useStudentStore } from '@store'
import StatCard from '@components/common/StatCard'
import CareerCard from '@components/common/CareerCard'
import ProgressBar from '@components/common/ProgressBar'
import Badge from '@components/common/Badge'
import { CAREERS, MOCK_STUDENT_STATS } from '@data/academicData'
import { PSYCHOMETRIC_QUESTIONS } from '@data/assessmentData'
import { scoreColor, scoreLabel } from '@utils/helpers'

const progressData = [
  { month: 'Aug', score: 45 }, { month: 'Sep', score: 58 },
  { month: 'Oct', score: 63 }, { month: 'Nov', score: 71 },
  { month: 'Dec', score: 78 }, { month: 'Jan', score: 82 },
]

const radarData = [
  { subject: 'Aptitude', A: 80 }, { subject: 'Logical', A: 65 },
  { subject: 'Verbal', A: 72 }, { subject: 'Numerical', A: 88 },
  { subject: 'Spatial', A: 55 }, { subject: 'Memory', A: 70 },
]

const upcomingExams = [
  { name: 'JEE Main', date: '2025-04-02', daysLeft: 48, color: 'text-blue-600', bg: 'bg-blue-50' },
  { name: 'BITSAT',   date: '2025-05-16', daysLeft: 92, color: 'text-purple-600', bg: 'bg-purple-50' },
  { name: 'VITEEE',   date: '2025-04-14', daysLeft: 61, color: 'text-green-600', bg: 'bg-green-50' },
]

const roadmapSteps = [
  { label: '10th Grade',  done: true  },
  { label: 'Stream: PCM', done: true  },
  { label: 'JEE / BITSAT',done: false },
  { label: 'B.Tech CSE',  done: false },
  { label: 'Campus / Job',done: false },
]

export default function StudentDashboard() {
  const { user }                   = useAuth()
  const { savedCareers, assessmentResults } = useStudentStore()

  const topCareers = useMemo(() => CAREERS.slice(0, 3), [])
  const assessmentDone = assessmentResults && assessmentResults.length > 0
  const completionPct  = 62 // mocked overall profile completion

  return (
    <div className="space-y-8">
      {/* Welcome banner */}
      <div className="relative bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-6 text-white overflow-hidden">
        <div className="absolute -right-10 -top-10 w-56 h-56 bg-white/5 rounded-full" />
        <div className="absolute -right-4 -bottom-10 w-36 h-36 bg-white/5 rounded-full" />
        <div className="relative">
          <p className="text-primary-200 text-sm font-medium">Welcome back 👋</p>
          <h1 className="text-2xl font-bold mt-0.5">{user?.name || 'Student'}</h1>
          <p className="text-primary-200 text-sm mt-1">
            Your profile is <span className="text-white font-semibold">{completionPct}% complete</span> — keep going!
          </p>
          <div className="mt-3 w-64 bg-white/20 rounded-full h-2">
            <div style={{ width: `${completionPct}%` }} className="h-2 bg-white rounded-full transition-all duration-700" />
          </div>
          {!assessmentDone && (
            <Link to="/student/assessment"
              className="mt-4 inline-flex items-center gap-2 bg-white text-primary-700 font-semibold text-sm px-5 py-2 rounded-xl hover:bg-primary-50 transition-colors">
              <Brain size={15} /> Take your Assessment <ArrowRight size={15} />
            </Link>
          )}
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Assessments Done" value="3 / 5" icon={<Brain />}
          color="text-primary-600" bg="bg-primary-50" trend="+1 this week" positive />
        <StatCard title="Careers Saved" value={savedCareers?.length || 4} icon={<Star />}
          color="text-amber-600" bg="bg-amber-50" />
        <StatCard title="Overall Score" value="82%" icon={<Target />}
          color="text-green-600" bg="bg-green-50" trend="+4% vs last month" positive />
        <StatCard title="Exams Tracked" value="5" icon={<Clock />}
          color="text-purple-600" bg="bg-purple-50" />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Journey Roadmap */}
        <div className="card col-span-1">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <MapPin size={16} className="text-primary-600" /> Your Journey
            </h3>
            <Link to="/student/roadmap" className="text-xs text-primary-600 hover:underline flex items-center gap-1">
              Full map <ChevronRight size={12} />
            </Link>
          </div>
          <div className="relative pl-5">
            <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-slate-200" />
            {roadmapSteps.map((step, i) => (
              <div key={i} className="flex items-center gap-3 mb-4 last:mb-0 relative">
                <div className={`absolute -left-3 w-4 h-4 rounded-full border-2 flex items-center justify-center
                  ${step.done
                    ? 'bg-primary-600 border-primary-600'
                    : i === roadmapSteps.findIndex(s => !s.done)
                      ? 'bg-white border-primary-400 ring-2 ring-primary-200'
                      : 'bg-white border-slate-300'}`}>
                  {step.done && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                </div>
                <span className={`text-sm ml-2 ${step.done ? 'text-slate-400 line-through' : i === roadmapSteps.findIndex(s => !s.done) ? 'text-primary-700 font-semibold' : 'text-slate-500'}`}>
                  {step.label}
                </span>
                {i === roadmapSteps.findIndex(s => !s.done) && (
                  <Badge variant="primary" size="sm">Next</Badge>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Progress Chart */}
        <div className="card col-span-1 xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <TrendingUp size={16} className="text-green-600" /> Score Progress
            </h3>
            <Badge variant="success" size="sm">+37 pts overall</Badge>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={progressData}>
              <defs>
                <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[30, 100]} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,.1)' }} />
              <Area type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2.5}
                fill="url(#scoreGrad)" dot={{ fill: '#6366f1', r: 4 }} activeDot={{ r: 6 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Career matches + Skills */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Top career matches */}
        <div className="xl:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <Zap size={16} className="text-amber-500" /> Top Career Matches
            </h3>
            <Link to="/student/career-explorer" className="text-xs text-primary-600 hover:underline flex items-center gap-1">
              Explore all <ChevronRight size={12} />
            </Link>
          </div>
          {topCareers.map(c => (
            <CareerCard key={c.id} career={c} compact />
          ))}
        </div>

        {/* Skills radar */}
        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <Award size={16} className="text-purple-600" /> Skill Radar
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid gridType="polygon" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
              <Radar dataKey="A" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.25} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
          <Link to="/student/skill-tracker" className="btn-outline w-full justify-center mt-3 text-sm">
            View Skills <ChevronRight size={14} />
          </Link>
        </div>
      </div>

      {/* Upcoming exams */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-800 flex items-center gap-2">
            <BookOpen size={16} className="text-blue-600" /> Upcoming Entrance Exams
          </h3>
          <Link to="/student/entrance-exams" className="text-xs text-primary-600 hover:underline flex items-center gap-1">
            All exams <ChevronRight size={12} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {upcomingExams.map((exam, i) => (
            <div key={i} className={`${exam.bg} rounded-xl p-4`}>
              <div className={`text-sm font-bold ${exam.color}`}>{exam.name}</div>
              <div className="text-2xl font-extrabold text-slate-800 mt-1">{exam.daysLeft}<span className="text-sm font-normal text-slate-500 ml-1">days</span></div>
              <div className="text-xs text-slate-500 mt-0.5">{exam.date}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
