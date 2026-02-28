/* ================================================================
   Landing Page — Marketing site
   ================================================================ */
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle, Star, Users, Award, TrendingUp, Brain, Map, Compass, BookOpen, Zap, Shield, Globe } from 'lucide-react'

const FEATURES = [
  { icon: Brain,    title: 'AI Psychometric Assessment', desc: 'Deep personality & aptitude analysis using AI-powered tests to uncover your hidden strengths.', color: 'bg-purple-100 text-purple-600' },
  { icon: Map,      title: 'Personalized Career Roadmap', desc: 'Visual step-by-step journey from 10th grade to your dream career — your Google Maps for academics.', color: 'bg-primary-100 text-primary-600' },
  { icon: Compass,  title: 'Career Explorer', desc: 'Browse 500+ career paths with match scores, salary data, required skills and top institutions.', color: 'bg-green-100 text-green-600' },
  { icon: BookOpen, title: 'Stream & Degree Guidance', desc: 'AI-powered stream selection after 10th with complete subject combinations and eligibility mapping.', color: 'bg-orange-100 text-orange-600' },
  { icon: Zap,      title: 'AI Career Advisor', desc: 'Chat with our AI counselor 24/7 for personalized guidance, doubt resolution and motivation.', color: 'bg-cyan-100 text-cyan-600' },
  { icon: TrendingUp, title: 'Market Insights', desc: 'Real-time job market data, salary benchmarks and trending career opportunities.', color: 'bg-rose-100 text-rose-600' },
]

const JOURNEY_STEPS = [
  { step: '10th', title: 'Psychometric Test', desc: 'Understand your personality, aptitude and interests', color: 'bg-purple-500' },
  { step: '11-12', title: 'Stream Selection', desc: 'Choose the right stream: PCM, PCB, Commerce or Arts', color: 'bg-primary-500' },
  { step: 'UG', title: 'Graduation Path', desc: 'Select the ideal degree and top college', color: 'bg-green-500' },
  { step: 'PG', title: 'Specialization', desc: 'Choose MBA, M.Tech, MSc or professional certifications', color: 'bg-orange-500' },
  { step: 'PhD', title: 'Research (Optional)', desc: 'Doctoral programs and fellowships', color: 'bg-cyan-500' },
  { step: '🎯', title: 'Career Launch', desc: 'Land your dream job with skill-matched opportunities', color: 'bg-rose-500' },
]

const STATS = [
  { value: '2,50,000+', label: 'Students Guided' },
  { value: '500+', label: 'Career Paths Mapped' },
  { value: '1,200+', label: 'Partner Institutions' },
  { value: '98%', label: 'Satisfaction Rate' },
]

const TESTIMONIALS = [
  { name: 'Priya Sharma', grade: 'Class 12 → IIT Bombay CSE', text: 'CareerPath AI helped me choose PCM with CS after my 10th. The roadmap showed me exactly what to study for JEE Advanced. Got into IIT Bombay!', rating: 5, avatar: '👩‍🎓' },
  { name: 'Arjun Patel', grade: 'Graduate → IIM Ahmedabad MBA', text: 'I was confused between CA and MBA. The AI advisor analyzed my personality and recommended MBA Finance. Best decision of my life.', rating: 5, avatar: '👨‍💼' },
  { name: 'Sneha K', grade: 'NEET aspirant → AIIMS Delhi', text: 'The psychometric test showed I was suited for medicine. The NEET roadmap and mentorship from counselors helped me crack AIIMS!', rating: 5, avatar: '👩‍⚕️' },
]

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* ── NAV ────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 8v8l10 6 10-6V8L12 2z"/>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v14M2 8l10 4 10-4"/>
              </svg>
            </div>
            <span className="text-lg font-display font-bold text-primary-700">CareerPath AI</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-primary-600 transition-colors">Features</a>
            <a href="#journey"  className="hover:text-primary-600 transition-colors">Journey</a>
            <a href="#careers"  className="hover:text-primary-600 transition-colors">Careers</a>
            <a href="#pricing"  className="hover:text-primary-600 transition-colors">Pricing</a>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/login"    className="text-sm font-semibold text-slate-600 hover:text-primary-600 transition-colors hidden sm:block">Sign In</Link>
            <Link to="/register" className="btn-primary text-sm px-4 py-2">Get Started Free</Link>
          </div>
        </div>
      </nav>

      {/* ── HERO ───────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 text-white">
        {/* Background elements */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="absolute top-20 right-10 w-96 h-96 bg-primary-600/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-sm font-medium text-primary-200 border border-white/20 mb-6">
                <Zap size={14} className="text-yellow-400" />
                AI-Powered Career Navigation · v2.0
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold leading-tight mb-6">
                Your{' '}
                <span className="bg-gradient-to-r from-cyan-300 to-primary-300 bg-clip-text text-transparent">
                  Google Maps
                </span>
                <br />for Academic &<br />Career Journey
              </h1>

              <p className="text-lg text-primary-200 leading-relaxed mb-8 max-w-xl">
                Navigate your complete academic path from <strong className="text-white">10th Grade → Stream → Graduation → PG → PhD → Career</strong>.
                AI-powered guidance trusted by 2,50,000+ students across India.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link to="/register" className="btn-xl bg-white text-primary-700 hover:bg-primary-50 shadow-glow font-bold text-base">
                  Start Free Assessment <ArrowRight size={18} />
                </Link>
                <a href="#journey" className="btn-xl border-2 border-white/30 text-white hover:bg-white/10 font-semibold text-base">
                  View Journey Map
                </a>
              </div>

              <div className="flex flex-wrap gap-4">
                {['No credit card required', 'GDPR compliant', 'AI-powered'].map(item => (
                  <div key={item} className="flex items-center gap-1.5 text-sm text-primary-200">
                    <CheckCircle size={14} className="text-green-400" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Hero illustration / dashboard mockup */}
            <div className="relative animate-slide-up animation-delay-200 hidden lg:block">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-6 shadow-2xl">
                {/* Mock dashboard card */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-2xl">🎯</div>
                    <div>
                      <p className="text-white font-semibold">Career Match Found!</p>
                      <p className="text-primary-200 text-sm">Based on your assessment</p>
                    </div>
                    <span className="ml-auto text-2xl font-bold text-green-400">92%</span>
                  </div>
                  <div className="h-px bg-white/10" />
                  {[
                    { career: 'Software Engineer', match: 92, color: 'bg-green-400' },
                    { career: 'Data Scientist',    match: 87, color: 'bg-primary-400' },
                    { career: 'AI / ML Engineer',  match: 84, color: 'bg-purple-400' },
                    { career: 'Product Manager',   match: 79, color: 'bg-orange-400' },
                  ].map(item => (
                    <div key={item.career} className="flex items-center gap-3">
                      <span className="text-sm text-primary-200 w-40 truncate">{item.career}</span>
                      <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.match}%` }} />
                      </div>
                      <span className="text-sm font-bold text-white w-9 text-right">{item.match}%</span>
                    </div>
                  ))}
                  <div className="flex gap-2 mt-3">
                    <div className="flex-1 bg-white/10 rounded-xl p-3 text-center">
                      <p className="text-2xl font-bold text-white">PCM</p>
                      <p className="text-xs text-primary-200">Recommended Stream</p>
                    </div>
                    <div className="flex-1 bg-white/10 rounded-xl p-3 text-center">
                      <p className="text-2xl font-bold text-white">B.Tech</p>
                      <p className="text-xs text-primary-200">Ideal Degree</p>
                    </div>
                    <div className="flex-1 bg-white/10 rounded-xl p-3 text-center">
                      <p className="text-2xl font-bold text-green-400">₹18L</p>
                      <p className="text-xs text-primary-200">Avg Salary</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ──────────────────────────────────────────────── */}
      <section className="bg-white py-12 border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map(stat => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl sm:text-4xl font-display font-extrabold text-primary-700">{stat.value}</p>
              <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ───────────────────────────────────────────── */}
      <section id="features" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="badge-primary text-xs mb-3">Features</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-4">
              Everything you need to navigate your career
            </h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              From psychometric testing to AI-powered roadmaps — we cover every step of your academic journey.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <div key={f.title} className={`card p-6 animate-slide-up animation-delay-${(i + 1) * 100}`}>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${f.color}`}>
                  <f.icon size={22} />
                </div>
                <h3 className="text-base font-semibold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── JOURNEY ────────────────────────────────────────────── */}
      <section id="journey" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="badge-success text-xs mb-3">The Journey</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-4">
              From 10th Grade to Dream Career
            </h2>
            <p className="text-lg text-slate-500 max-w-xl mx-auto">
              A structured, AI-guided progression through every academic milestone.
            </p>
          </div>
          <div className="relative">
            {/* Connector line */}
            <div className="hidden lg:block absolute top-8 left-[8.33%] right-[8.33%] h-0.5 bg-gradient-to-r from-purple-500 via-primary-500 to-rose-500" />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
              {JOURNEY_STEPS.map((s, i) => (
                <div key={s.step} className={`flex flex-col items-center text-center animate-fade-in animation-delay-${(i + 1) * 100}`}>
                  <div className={`w-16 h-16 rounded-2xl ${s.color} text-white flex items-center justify-center text-2xl font-display font-bold shadow-lg mb-3 relative z-10`}>
                    {s.step}
                  </div>
                  <h4 className="text-sm font-semibold text-slate-800 mb-1">{s.title}</h4>
                  <p className="text-xs text-slate-500 leading-snug">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ───────────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-br from-primary-950 to-primary-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">Success Stories</h2>
            <p className="text-primary-300">Real students. Real transformations.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-primary-100 leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/10">
                  <div className="text-3xl">{t.avatar}</div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-primary-300">{t.grade}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING TEASER ─────────────────────────────────────── */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="badge-warning text-xs mb-3">Pricing</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-4">Simple, Transparent Pricing</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">Start free. Upgrade when you need expert guidance.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { name: 'Free', price: '₹0', period: 'forever', color: 'border-slate-200', badge: null, features: ['Basic career assessment', 'Stream selector tool', 'Career explorer (10 careers)', '1 roadmap preview', 'Community forum access'] },
              { name: 'Pro', price: '₹999', period: '/month', color: 'border-primary-500 shadow-glow', badge: 'Most Popular', features: ['Full psychometric battery', 'Unlimited career matches', 'Detailed roadmap with timeline', 'College shortlisting AI', '5 AI chatbot sessions/month', 'Skill gap analysis', 'PDF reports'] },
              { name: 'Premium', price: '₹2,499', period: '/month', color: 'border-purple-500', badge: 'Best Value', features: ['Everything in Pro', 'Live counselor sessions (2/mo)', 'Parent progress dashboard', 'College application guidance', 'Scholarship finder', 'Priority support', 'Custom study plan'] },
            ].map(plan => (
              <div key={plan.name} className={`relative card border-2 ${plan.color} p-6`}>
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="badge-primary text-xs px-3 py-1">{plan.badge}</span>
                  </div>
                )}
                <h3 className="text-lg font-bold text-slate-900 mb-1">{plan.name}</h3>
                <div className="flex items-end gap-1 mb-4">
                  <span className="text-3xl font-display font-extrabold text-slate-900">{plan.price}</span>
                  <span className="text-sm text-slate-400 mb-1">{plan.period}</span>
                </div>
                <ul className="space-y-2.5 mb-6">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle size={14} className="text-green-500 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/register"
                  className={plan.name === 'Pro' ? 'btn-primary w-full justify-center' : 'btn-outline w-full justify-center'}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
            Start Your Career Journey Today
          </h2>
          <p className="text-lg text-primary-200 mb-8">
            Join 2,50,000+ students who found their perfect career path. Free assessment takes 15 minutes.
          </p>
          <Link to="/register" className="btn-xl bg-white text-primary-700 hover:bg-primary-50 font-bold">
            Take Free Assessment <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────── */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl bg-primary-600 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 8v8l10 6 10-6V8L12 2z"/>
                  </svg>
                </div>
                <span className="text-white font-bold font-display">CareerPath AI</span>
              </div>
              <p className="text-sm leading-relaxed">Your AI-powered companion for navigating the complete academic and career journey.</p>
            </div>
            {[
              { title: 'Product',  links: ['Features', 'Pricing', 'Career Explorer', 'Assessment', 'Roadmap'] },
              { title: 'Company',  links: ['About Us', 'Blog', 'Careers', 'Press', 'Partners'] },
              { title: 'Support',  links: ['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service', 'GDPR'] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="text-sm font-semibold text-white mb-4">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map(link => (
                    <li key={link}><a href="#" className="text-sm hover:text-white transition-colors">{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs">© 2026 CareerPath AI. All rights reserved.</p>
            <div className="flex items-center gap-2 text-xs">
              <Globe size={12} />
              <span>Available in English, Hindi, Tamil, Telugu, Marathi, Bengali</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
