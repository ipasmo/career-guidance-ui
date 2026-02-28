import React, { useState } from 'react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts'
import PageHeader from '@components/common/PageHeader'
import ProgressBar from '@components/common/ProgressBar'
import Badge from '@components/common/Badge'
import Tabs from '@components/common/Tabs'

const monthlyScores = [
  { month: 'Aug', Math: 72, Science: 68, English: 80 },
  { month: 'Sep', Math: 75, Science: 71, English: 82 },
  { month: 'Oct', Math: 78, Science: 75, English: 78 },
  { month: 'Nov', Math: 82, Science: 79, English: 85 },
  { month: 'Dec', Math: 85, Science: 82, English: 88 },
  { month: 'Jan', Math: 88, Science: 84, English: 86 },
]

const mockTestScores = [
  { test: 'Mock 1', score: 120, max: 300, percentile: 62 },
  { test: 'Mock 2', score: 145, max: 300, percentile: 71 },
  { test: 'Mock 3', score: 162, max: 300, percentile: 76 },
  { test: 'Mock 4', score: 178, max: 300, percentile: 82 },
]

const skillGaps = [
  { skill: 'Organic Chemistry', current: 55, target: 80 },
  { skill: 'Integration (Calculus)', current: 62, target: 90 },
  { skill: 'Modern Physics', current: 70, target: 85 },
  { skill: 'Coordinate Geometry', current: 78, target: 90 },
  { skill: 'Error Analysis', current: 42, target: 75 },
]

const TABS = [
  { id: 'academic', label: 'Academic Scores' },
  { id: 'mock', label: 'Mock Tests' },
  { id: 'skills', label: 'Skill Gaps' },
]

export default function ParentProgress() {
  const [tab, setTab] = useState('academic')

  return (
    <div className="space-y-6">
      <PageHeader title="Detailed Progress" subtitle="Deep-dive into your ward's academic performance" />
      <Tabs tabs={TABS} activeTab={tab} onChange={setTab} />

      {tab === 'academic' && (
        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-4">Subject-wise Score Trend</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={monthlyScores}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis domain={[60, 100]} tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,.1)' }} />
              <Legend />
              <Line type="monotone" dataKey="Math"    stroke="#6366f1" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="Science" stroke="#22c55e" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="English" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {tab === 'mock' && (
        <div className="space-y-4">
          <div className="card">
            <h3 className="font-semibold text-slate-800 mb-4">Mock Test Score Progression</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={mockTestScores}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="test" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,.1)' }} />
                <Bar dataKey="score" fill="#6366f1" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {mockTestScores.map(t => (
              <div key={t.test} className="card text-center py-4">
                <div className="text-xs text-slate-500">{t.test}</div>
                <div className="text-2xl font-extrabold text-primary-600 mt-1">{t.score}</div>
                <div className="text-xs text-slate-400">of {t.max}</div>
                <Badge variant="success" size="sm" className="mt-2">{t.percentile}th %ile</Badge>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'skills' && (
        <div className="card space-y-4">
          <h3 className="font-semibold text-slate-800">Skill Gap Analysis</h3>
          <p className="text-sm text-slate-500">Current level vs. target level for JEE preparation</p>
          {skillGaps.map(sg => (
            <div key={sg.skill}>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-slate-700">{sg.skill}</span>
                <span className="text-slate-500">{sg.current}% → <span className="text-primary-600 font-bold">{sg.target}%</span></span>
              </div>
              <div className="relative h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div style={{ width: `${sg.current}%` }} className="h-full bg-primary-500 rounded-full" />
                <div style={{ left: `${sg.target}%` }} className="absolute top-0 bottom-0 w-0.5 bg-green-500" />
              </div>
              <div className="text-xs text-red-500 mt-0.5">Gap: {sg.target - sg.current}%</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
