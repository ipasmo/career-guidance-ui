import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Eye, EyeOff, User, Mail, Lock, Phone, ArrowRight, Loader, GraduationCap } from 'lucide-react'
import { useAuth } from '@contexts/AuthContext'
import toast from 'react-hot-toast'

const ROLES = [
  { value: 'student',   label: 'Student',            icon: '🎓', desc: 'I am looking for career guidance' },
  { value: 'parent',    label: 'Parent',              icon: '👨‍👩‍👧', desc: 'Monitoring my child\'s progress' },
  { value: 'counselor', label: 'Career Counselor',    icon: '👨‍💼', desc: 'I guide students professionally' },
  { value: 'employer',  label: 'Employer / Recruiter',icon: '🏢', desc: 'Looking to hire talented graduates' },
]

const GRADES = ['Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12', 'UG (1st yr)', 'UG (2nd yr)', 'UG (3rd yr)', 'UG (4th yr)', 'Graduate', 'Post Graduate', 'Working Professional']

export default function Register() {
  const { register: registerUser } = useAuth()
  const [showPwd, setShowPwd]    = useState(false)
  const [loading, setLoading]    = useState(false)
  const [selectedRole, setRole]  = useState('student')
  const [step, setStep]          = useState(1) // multi-step form

  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: { firstName: '', lastName: '', email: '', phone: '', password: '', grade: '', role: 'student', agreeTerms: false },
  })

  const onSubmit = async (data) => {
    setLoading(true)
    const result = await registerUser({ ...data, role: selectedRole })
    if (!result.success) {
      toast.error(result.error || 'Registration failed')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-950 via-primary-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <GraduationCap size={20} className="text-white" />
            </div>
            <span className="text-xl font-display font-bold text-white">CareerPath AI</span>
          </div>
          <h1 className="text-2xl font-display font-bold text-white">Create your account</h1>
          <p className="text-primary-300 text-sm mt-1">Start your AI-powered career journey — free forever</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8">
          {/* Step 1: Select role */}
          {step === 1 && (
            <div>
              <h2 className="text-base font-semibold text-slate-900 mb-4">I am a...</h2>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {ROLES.map(role => (
                  <button
                    key={role.value}
                    type="button"
                    onClick={() => setRole(role.value)}
                    className={`p-4 rounded-2xl border-2 text-left transition-all ${
                      selectedRole === role.value
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-slate-200 hover:border-primary-300'
                    }`}
                  >
                    <div className="text-2xl mb-1.5">{role.icon}</div>
                    <div className="text-sm font-semibold text-slate-800">{role.label}</div>
                    <div className="text-xs text-slate-500 mt-0.5 leading-tight">{role.desc}</div>
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => setStep(2)} className="btn-primary w-full justify-center">
                Continue <ArrowRight size={16} />
              </button>
              <p className="text-center text-sm text-slate-500 mt-4">
                Already have an account? <Link to="/login" className="text-primary-600 font-semibold">Sign in</Link>
              </p>
            </div>
          )}

          {/* Step 2: Details */}
          {step === 2 && (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <button type="button" onClick={() => setStep(1)} className="text-xs text-primary-600 font-medium flex items-center gap-1 mb-2">
                ← Change role ({ROLES.find(r => r.value === selectedRole)?.label})
              </button>

              {/* Name row */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">First Name</label>
                  <div className="relative">
                    <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input {...register('firstName', { required: 'Required' })}
                      placeholder="Priya" className={`input pl-9 ${errors.firstName ? 'input-error' : ''}`} />
                  </div>
                  {errors.firstName && <p className="error-text">{errors.firstName.message}</p>}
                </div>
                <div>
                  <label className="label">Last Name</label>
                  <input {...register('lastName', { required: 'Required' })}
                    placeholder="Sharma" className={`input ${errors.lastName ? 'input-error' : ''}`} />
                  {errors.lastName && <p className="error-text">{errors.lastName.message}</p>}
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="label">Email</label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="email" {...register('email', { required: 'Email required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })}
                    placeholder="you@email.com" className={`input pl-9 ${errors.email ? 'input-error' : ''}`} />
                </div>
                {errors.email && <p className="error-text">{errors.email.message}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="label">Phone (optional)</label>
                <div className="relative">
                  <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input {...register('phone')} placeholder="+91 9876543210" className="input pl-9" />
                </div>
              </div>

              {/* Grade (students only) */}
              {selectedRole === 'student' && (
                <div>
                  <label className="label">Current Grade / Year</label>
                  <select {...register('grade', { required: 'Select your grade' })} className={`input ${errors.grade ? 'input-error' : ''}`}>
                    <option value="">Select grade...</option>
                    {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                  {errors.grade && <p className="error-text">{errors.grade.message}</p>}
                </div>
              )}

              {/* Password */}
              <div>
                <label className="label">Password</label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type={showPwd ? 'text' : 'password'}
                    {...register('password', { required: 'Required', minLength: { value: 8, message: 'Minimum 8 characters' }, pattern: { value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, message: 'Must include uppercase, lowercase and number' } })}
                    placeholder="Min. 8 chars with uppercase & number"
                    className={`input pl-9 pr-10 ${errors.password ? 'input-error' : ''}`} />
                  <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {errors.password && <p className="error-text">{errors.password.message}</p>}
              </div>

              {/* Terms */}
              <div className="flex items-start gap-2">
                <input type="checkbox" id="agree" {...register('agreeTerms', { required: 'You must agree to continue' })} className="w-4 h-4 rounded accent-primary-600 mt-0.5 flex-shrink-0" />
                <label htmlFor="agree" className="text-xs text-slate-600">
                  I agree to the{' '}
                  <a href="#" className="text-primary-600 hover:underline">Terms of Service</a> and{' '}
                  <a href="#" className="text-primary-600 hover:underline">Privacy Policy</a>. I understand my data is protected under GDPR.
                </label>
              </div>
              {errors.agreeTerms && <p className="error-text">{errors.agreeTerms.message}</p>}

              <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
                {loading ? <Loader size={16} className="animate-spin" /> : <>Create Account <ArrowRight size={16} /></>}
              </button>

              <p className="text-center text-xs text-slate-500">
                Already registered? <Link to="/login" className="text-primary-600 font-semibold">Sign in</Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
