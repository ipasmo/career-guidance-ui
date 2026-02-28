import React, { useState } from 'react'
import { Camera, Save, Loader, Medal, BookOpen, MapPin, Phone, Mail, Globe, Plus, X } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useAuth } from '@contexts/AuthContext'
import PageHeader from '@components/common/PageHeader'
import Avatar from '@components/common/Avatar'
import Badge from '@components/common/Badge'
import Tabs from '@components/common/Tabs'
import toast from 'react-hot-toast'

const GRADE_OPTIONS    = ['9th', '10th', '11th', '12th', 'Undergraduate', 'Post-Graduate']
const STREAM_OPTIONS   = ['PCM', 'PCB', 'PCMB', 'Commerce', 'Arts/Humanities', 'Vocational', 'Not applicable']
const INTEREST_OPTIONS = ['Technology', 'Medicine', 'Business', 'Arts', 'Law', 'Science', 'Design', 'Education', 'Sports', 'Music', 'Writing', 'Finance']

export default function Profile() {
  const { user, updateProfile } = useAuth()
  const [saving, setSaving]     = useState(false)
  const [interests, setInterests] = useState(user?.interests || ['Technology', 'Science'])
  const [achievements, setAch]  = useState(user?.achievements || [
    'District Science Olympiad – Gold Medal',
    'School Topper – 10th Grade',
    'Coding Club Secretary',
  ])
  const [newAch, setNewAch]     = useState('')
  const [activeTab, setActiveTab] = useState('personal')

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      name:      user?.name     || '',
      email:     user?.email    || '',
      phone:     user?.phone    || '',
      grade:     user?.grade    || '11th',
      stream:    user?.stream   || 'PCM',
      school:    user?.school   || '',
      city:      user?.city     || '',
      bio:       user?.bio      || '',
      board:     user?.board    || 'CBSE',
      maths:     user?.marks?.maths     || '',
      science:   user?.marks?.science   || '',
      english:   user?.marks?.english   || '',
      social:    user?.marks?.social    || '',
      language:  user?.marks?.language  || '',
    }
  })

  const onSubmit = async (data) => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 800))
    await updateProfile({ ...data, interests, achievements })
    toast.success('Profile updated!')
    setSaving(false)
  }

  const toggleInterest = (v) => setInterests(p => p.includes(v) ? p.filter(i => i !== v) : [...p, v])
  const addAch = () => { if (newAch.trim()) { setAch(p => [...p, newAch.trim()]); setNewAch('') } }

  const TABS = [
    { id: 'personal', label: 'Personal Info' },
    { id: 'academic', label: 'Academics' },
    { id: 'interests','label': 'Interests' },
    { id: 'achievements', label: 'Achievements' },
  ]

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <PageHeader title="My Profile" subtitle="Manage your personal information and academic details" />

      {/* Avatar card */}
      <div className="card flex items-center gap-5">
        <div className="relative">
          <Avatar name={user?.name} src={user?.avatar} size="xl" />
          <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white hover:bg-primary-700 transition-colors shadow-md">
            <Camera size={14} />
          </button>
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">{user?.name}</h2>
          <p className="text-sm text-slate-500">{user?.email}</p>
          <div className="flex gap-2 mt-1.5">
            <Badge variant="primary" size="sm">{user?.grade || '11th Grade'}</Badge>
            <Badge variant="slate" size="sm">{user?.stream || 'PCM'}</Badge>
            <Badge variant="green" size="sm">Student</Badge>
          </div>
        </div>
      </div>

      <Tabs tabs={TABS} activeTab={activeTab} onChange={setActiveTab} />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {activeTab === 'personal' && (
          <div className="card space-y-4">
            <h3 className="font-semibold text-slate-700">Personal Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Full Name</label>
                <input {...register('name', { required: true })} className={`input ${errors.name ? 'input-error' : ''}`} placeholder="Your name" />
              </div>
              <div>
                <label className="label">Email</label>
                <input {...register('email', { required: true })} className="input" type="email" placeholder="you@email.com" />
              </div>
              <div>
                <label className="label">Phone</label>
                <input {...register('phone')} className="input" type="tel" placeholder="+91 98765 43210" />
              </div>
              <div>
                <label className="label">City</label>
                <input {...register('city')} className="input" placeholder="Mumbai" />
              </div>
            </div>
            <div>
              <label className="label">About Me</label>
              <textarea {...register('bio')} className="input min-h-[80px]" placeholder="Tell us about yourself, your goals and aspirations..." />
            </div>
          </div>
        )}

        {activeTab === 'academic' && (
          <div className="card space-y-4">
            <h3 className="font-semibold text-slate-700">Academic Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="label">Grade / Year</label>
                <select {...register('grade')} className="input cursor-pointer">
                  {GRADE_OPTIONS.map(g => <option key={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Stream</label>
                <select {...register('stream')} className="input cursor-pointer">
                  {STREAM_OPTIONS.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Board</label>
                <select {...register('board')} className="input cursor-pointer">
                  {['CBSE', 'ICSE', 'State Board', 'IB', 'IGCSE'].map(b => <option key={b}>{b}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="label">School / Institution</label>
              <input {...register('school')} className="input" placeholder="Delhi Public School, RK Puram" />
            </div>
            <h4 className="font-medium text-slate-600 mt-2 text-sm">Last Exam Marks (%)</h4>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[['maths','Maths'],['science','Science'],['english','English'],['social','Social'],['language','Language']].map(([k, l]) => (
                <div key={k}>
                  <label className="label text-[11px]">{l}</label>
                  <input {...register(k)} className="input text-center" type="number" min={0} max={100} placeholder="–" />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'interests' && (
          <div className="card space-y-4">
            <h3 className="font-semibold text-slate-700">Interests & Passions</h3>
            <p className="text-sm text-slate-500">Select all areas that interest you. These help us personalise career recommendations.</p>
            <div className="flex flex-wrap gap-2">
              {INTEREST_OPTIONS.map(opt => (
                <button key={opt} type="button" onClick={() => toggleInterest(opt)}
                  className={`px-3 py-1.5 rounded-xl text-sm font-medium border-2 transition-all ${
                    interests.includes(opt)
                      ? 'bg-primary-600 border-primary-600 text-white shadow-sm'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-primary-300'
                  }`}>
                  {opt}
                </button>
              ))}
            </div>
            <div className="text-xs text-slate-400">{interests.length} selected</div>
          </div>
        )}

        {activeTab === 'achievements' && (
          <div className="card space-y-4">
            <h3 className="font-semibold text-slate-700">Achievements & Awards</h3>
            <div className="space-y-2">
              {achievements.map((a, i) => (
                <div key={i} className="flex items-center gap-3 bg-slate-50 rounded-xl px-4 py-2.5">
                  <Medal size={14} className="text-amber-500 flex-shrink-0" />
                  <span className="text-sm text-slate-700 flex-1">{a}</span>
                  <button type="button" onClick={() => setAch(p => p.filter((_, j) => j !== i))}
                    className="text-slate-400 hover:text-red-500 transition-colors">
                    <X size={13} />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input value={newAch} onChange={e => setNewAch(e.target.value)}
                placeholder="Add an achievement..." className="input flex-1 text-sm" onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addAch())} />
              <button type="button" onClick={addAch} className="btn-outline"><Plus size={15} /></button>
            </div>
          </div>
        )}

        <button type="submit" disabled={saving} className="btn-primary w-full justify-center py-3">
          {saving ? <Loader size={16} className="animate-spin" /> : <Save size={16} />}
          {saving ? 'Saving…' : 'Save Profile'}
        </button>
      </form>
    </div>
  )
}
