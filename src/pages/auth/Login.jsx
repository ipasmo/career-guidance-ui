import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Eye, EyeOff, Mail, Lock, ArrowRight, Loader } from 'lucide-react'
import { useAuth } from '@contexts/AuthContext'
import toast from 'react-hot-toast'

export default function Login() {
  const { login } = useAuth()
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { email: '', password: '', remember: false },
  })

  const onSubmit = async (data) => {
    setLoading(true)
    const result = await login(data)
    if (!result.success) {
      toast.error(result.error || 'Login failed')
    }
    setLoading(false)
  }

  /* Demo quick login */
  const demoLogin = (role) => {
    const demos = {
      student:   { email: 'student@demo.com',   password: 'Demo@1234' },
      counselor: { email: 'counselor@demo.com', password: 'Demo@1234' },
      admin:     { email: 'admin@demo.com',      password: 'Demo@1234' },
      employer:  { email: 'employer@demo.com',   password: 'Demo@1234' },
    }
    login(demos[role])
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center gap-2.5 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 8v8l10 6 10-6V8L12 2z"/>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v14M2 8l10 4 10-4"/>
              </svg>
            </div>
          </div>
          <h1 className="text-2xl font-display font-bold text-white">Welcome back</h1>
          <p className="text-primary-300 text-sm mt-1">Sign in to continue your career journey</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email */}
            <div>
              <label className="label">Email address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  {...register('email', {
                    required: 'Email is required',
                    pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email address' }
                  })}
                  placeholder="your@email.com"
                  className={`input pl-10 ${errors.email ? 'input-error' : ''}`}
                />
              </div>
              {errors.email && <p className="error-text">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="label mb-0">Password</label>
                <Link to="/forgot-password" className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Minimum 6 characters' } })}
                  placeholder="••••••••"
                  className={`input pl-10 pr-10 ${errors.password ? 'input-error' : ''}`}
                />
                <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="error-text">{errors.password.message}</p>}
            </div>

            {/* Remember */}
            <div className="flex items-center gap-2">
              <input type="checkbox" id="remember" {...register('remember')} className="w-4 h-4 rounded accent-primary-600" />
              <label htmlFor="remember" className="text-sm text-slate-600 cursor-pointer">Remember me for 30 days</label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center py-3 text-sm font-semibold"
            >
              {loading ? <Loader size={16} className="animate-spin" /> : <>Sign In <ArrowRight size={16} /></>}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200" /></div>
            <div className="relative text-center"><span className="bg-white px-3 text-xs text-slate-400 font-medium">Or try a demo account</span></div>
          </div>

          {/* Demo accounts */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { role: 'student',   label: 'Student',   icon: '🎓', color: 'bg-primary-50 hover:bg-primary-100 text-primary-700 border-primary-200' },
              { role: 'counselor', label: 'Counselor', icon: '👨‍💼', color: 'bg-green-50 hover:bg-green-100 text-green-700 border-green-200' },
              { role: 'admin',     label: 'Admin',     icon: '⚙️', color: 'bg-orange-50 hover:bg-orange-100 text-orange-700 border-orange-200' },
              { role: 'employer',  label: 'Employer',  icon: '🏢', color: 'bg-purple-50 hover:bg-purple-100 text-purple-700 border-purple-200' },
            ].map(d => (
              <button
                key={d.role}
                onClick={() => demoLogin(d.role)}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-semibold transition-colors ${d.color}`}
              >
                {d.icon} {d.label}
              </button>
            ))}
          </div>

          <p className="text-center text-sm text-slate-500 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-600 font-semibold hover:text-primary-700">Create free account</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
