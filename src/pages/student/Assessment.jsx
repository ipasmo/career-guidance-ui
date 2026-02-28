import React, { useState, useEffect, useCallback } from 'react'
import { Brain, ChevronRight, ChevronLeft, Clock, CheckCircle, BarChart2, RotateCcw } from 'lucide-react'
import { useStudentStore } from '@store'
import PageHeader from '@components/common/PageHeader'
import ProgressBar from '@components/common/ProgressBar'
import Badge from '@components/common/Badge'
import ScoreRing from '@components/common/ScoreRing'
import { PSYCHOMETRIC_QUESTIONS, APTITUDE_QUESTIONS, INTEREST_CATEGORIES } from '@data/assessmentData'
import { cn } from '@utils/helpers'
import toast from 'react-hot-toast'

const SECTIONS = [
  { id: 'psychometric', label: 'Psychometric',  icon: '🧠', color: 'primary',  questions: PSYCHOMETRIC_QUESTIONS, time: 15 },
  { id: 'aptitude',     label: 'Aptitude',       icon: '⚡', color: 'amber',    questions: APTITUDE_QUESTIONS,    time: 20 },
  { id: 'interest',     label: 'Interest Survey', icon: '🎯', color: 'green',   questions: [],                    time: 10 },
]

function Timer({ seconds }) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0')
  const s = (seconds % 60).toString().padStart(2, '0')
  const urgent = seconds < 60
  return (
    <span className={cn('font-mono text-lg font-bold', urgent ? 'text-red-600 animate-pulse' : 'text-slate-700')}>
      <Clock size={14} className="inline mr-1 -mt-0.5" />{m}:{s}
    </span>
  )
}

function InterestSection({ answers, setAnswers }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {INTEREST_CATEGORIES.map(cat => (
        <div key={cat.id} className="border border-slate-200 rounded-xl p-4 hover:border-primary-300 transition-colors">
          <div className="flex items-start gap-3">
            <span className="text-2xl">{cat.icon}</span>
            <div className="flex-1">
              <div className="font-medium text-slate-800 text-sm">{cat.name}</div>
              <p className="text-xs text-slate-500 mt-0.5">{cat.description}</p>
            </div>
          </div>
          <div className="mt-3 flex gap-2 flex-wrap">
            {[1, 2, 3, 4, 5].map(v => (
              <button key={v} onClick={() => setAnswers(prev => ({ ...prev, [cat.id]: v }))}
                className={cn('w-8 h-8 rounded-lg text-sm font-semibold transition-all',
                  answers[cat.id] === v
                    ? 'bg-primary-600 text-white shadow-md scale-105'
                    : 'bg-slate-100 text-slate-600 hover:bg-primary-50 hover:text-primary-700'
                )}>
                {v}
              </button>
            ))}
            <span className="text-xs text-slate-400 self-center ml-1">1=Low  5=High</span>
          </div>
        </div>
      ))}
    </div>
  )
}

function ResultsScreen({ results, onRetake }) {
  const overall = Math.round(results.reduce((s, r) => s + r.score, 0) / results.length)
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="card text-center py-8">
        <ScoreRing score={overall} size={130} strokeWidth={10} />
        <h2 className="text-2xl font-bold text-slate-800 mt-4">Assessment Complete!</h2>
        <p className="text-slate-500 text-sm mt-1">Here's how you performed across all sections.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {results.map(r => (
          <div key={r.id} className="card text-center">
            <ScoreRing score={r.score} size={80} strokeWidth={7} />
            <div className="font-semibold text-slate-700 mt-3 text-sm">{r.label}</div>
            <div className="text-xs text-slate-400">{r.correct}/{r.total} correct</div>
          </div>
        ))}
      </div>
      <div className="flex gap-3 justify-center">
        <button onClick={onRetake} className="btn-outline"><RotateCcw size={15} /> Retake</button>
        <button className="btn-primary"><BarChart2 size={15} /> View Full Report</button>
      </div>
    </div>
  )
}

export default function Assessment() {
  const { setAssessmentResults } = useStudentStore()
  const [phase, setPhase]         = useState('overview') // overview | test | results
  const [sectionIdx, setSectionIdx] = useState(0)
  const [qIdx, setQIdx]           = useState(0)
  const [answers, setAnswers]     = useState({})
  const [timeLeft, setTimeLeft]   = useState(0)
  const [results, setResults]     = useState([])

  const section = SECTIONS[sectionIdx]

  useEffect(() => {
    if (phase !== 'test') return
    setTimeLeft(section.time * 60)
  }, [sectionIdx, phase])

  useEffect(() => {
    if (phase !== 'test' || timeLeft <= 0) return
    const t = setInterval(() => setTimeLeft(p => {
      if (p <= 1) { handleNextSection(); return 0 }
      return p - 1
    }), 1000)
    return () => clearInterval(t)
  }, [phase, timeLeft, sectionIdx])

  const handleAnswer = (qId, val) => setAnswers(p => ({ ...p, [qId]: val }))

  const handleNextSection = useCallback(() => {
    const s = SECTIONS[sectionIdx]
    let correct = 0, total = 0
    if (s.id === 'psychometric') {
      total = PSYCHOMETRIC_QUESTIONS.length
      correct = PSYCHOMETRIC_QUESTIONS.reduce((acc, q) => acc + (answers[q.id] !== undefined ? 1 : 0), 0)
    } else if (s.id === 'aptitude') {
      total = APTITUDE_QUESTIONS.length
      correct = APTITUDE_QUESTIONS.reduce((acc, q) => acc + (answers[q.id] === q.answer ? 1 : 0), 0)
    } else {
      total = INTEREST_CATEGORIES.length
      correct = INTEREST_CATEGORIES.reduce((acc, c) => acc + (answers[c.id] !== undefined ? 1 : 0), 0)
    }
    const score = Math.round((correct / Math.max(total, 1)) * 100)
    const sectionResult = { id: s.id, label: s.label, score, correct, total }
    const newResults = [...results, sectionResult]

    if (sectionIdx < SECTIONS.length - 1) {
      setResults(newResults)
      setSectionIdx(p => p + 1)
      setQIdx(0)
    } else {
      setAssessmentResults(newResults)
      setResults(newResults)
      setPhase('results')
      toast.success('Assessment completed!')
    }
  }, [sectionIdx, answers, results, setAssessmentResults])

  const questions = section.id === 'interest' ? [] : section.questions
  const currentQ  = questions[qIdx]
  const progress  = questions.length ? Math.round(((qIdx + 1) / questions.length) * 100) : 0
  const totalProgress = Math.round(((sectionIdx + (qIdx + 1) / Math.max(questions.length, 1)) / SECTIONS.length) * 100)

  if (phase === 'results') {
    return (
      <div className="max-w-3xl mx-auto">
        <PageHeader title="Assessment Results" subtitle="Your comprehensive career readiness report" />
        <ResultsScreen results={results} onRetake={() => { setPhase('overview'); setSectionIdx(0); setQIdx(0); setAnswers({}); setResults([]) }} />
      </div>
    )
  }

  if (phase === 'overview') {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <PageHeader title="Career Assessment" subtitle="Complete all sections to unlock personalized career recommendations" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {SECTIONS.map((s, i) => (
            <div key={s.id} className="card hover:card-hover text-center">
              <div className="text-4xl mb-3">{s.icon}</div>
              <div className="font-semibold text-slate-800">{s.label}</div>
              <div className="text-xs text-slate-500 mt-1">{s.time} minutes</div>
              <Badge variant={s.color} size="sm" className="mt-3">
                {s.id === 'aptitude' ? `${s.questions.length} MCQs` : s.id === 'interest' ? `${INTEREST_CATEGORIES.length} categories` : `${s.questions.length} questions`}
              </Badge>
            </div>
          ))}
        </div>
        <div className="card bg-amber-50 border-amber-200">
          <h4 className="font-semibold text-amber-800 mb-2">📋 Instructions</h4>
          <ul className="text-sm text-amber-700 space-y-1 list-disc list-inside">
            <li>Answer all questions to the best of your ability. There are no right or wrong psychometric answers.</li>
            <li>Each section is timed. You can navigate within a section before submitting.</li>
            <li>Your results will generate a personalised career roadmap.</li>
          </ul>
        </div>
        <button onClick={() => { setPhase('test'); setSectionIdx(0); setQIdx(0) }} className="btn-primary w-full justify-center py-3 text-base">
          Start Assessment <ChevronRight size={18} />
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Header bar */}
      <div className="card flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{section.icon}</span>
          <div>
            <div className="font-semibold text-slate-800">{section.label}</div>
            <div className="text-xs text-slate-400">Section {sectionIdx + 1} of {SECTIONS.length}</div>
          </div>
        </div>
        <Timer seconds={timeLeft} />
      </div>

      {/* Overall progress */}
      <div>
        <div className="flex justify-between text-xs text-slate-500 mb-1">
          <span>Overall progress</span><span>{totalProgress}%</span>
        </div>
        <ProgressBar value={totalProgress} color="primary" animated />
      </div>

      {/* Interest survey */}
      {section.id === 'interest' ? (
        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-1">Rate your interest in each area</h3>
          <p className="text-sm text-slate-500 mb-4">1 = Not interested, 5 = Very interested</p>
          <InterestSection answers={answers} setAnswers={setAnswers} />
          <button onClick={handleNextSection} className="btn-primary mt-6 w-full justify-center">
            {sectionIdx < SECTIONS.length - 1 ? 'Next Section' : 'Finish Assessment'} <ChevronRight size={16} />
          </button>
        </div>
      ) : currentQ ? (
        <div className="card space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Question {qIdx + 1} of {questions.length}</span>
            <ProgressBar value={progress} color={section.color} small />
          </div>
          <h3 className="text-base font-semibold text-slate-800 leading-relaxed">{currentQ.question}</h3>

          {/* Options */}
          <div className="space-y-2">
            {currentQ.options.map((opt, i) => (
              <button key={i} onClick={() => handleAnswer(currentQ.id, section.id === 'aptitude' ? i : opt.value ?? i)}
                className={cn('w-full text-left px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all',
                  answers[currentQ.id] === (section.id === 'aptitude' ? i : opt.value ?? i)
                    ? 'border-primary-500 bg-primary-50 text-primary-700 shadow-sm'
                    : 'border-slate-200 hover:border-primary-300 hover:bg-primary-50/50 text-slate-700'
                )}>
                <span className="font-bold mr-2">{String.fromCharCode(65 + i)}.</span>
                {typeof opt === 'string' ? opt : opt.label}
              </button>
            ))}
          </div>

          {/* Nav */}
          <div className="flex items-center justify-between pt-2">
            <button onClick={() => setQIdx(p => Math.max(0, p - 1))} disabled={qIdx === 0}
              className="btn-outline disabled:opacity-40"><ChevronLeft size={15} /> Back</button>
            {qIdx < questions.length - 1 ? (
              <button onClick={() => setQIdx(p => p + 1)} className="btn-primary">
                Next <ChevronRight size={15} />
              </button>
            ) : (
              <button onClick={handleNextSection} className="btn-primary">
                {sectionIdx < SECTIONS.length - 1 ? 'Next Section' : 'Finish'} <CheckCircle size={15} />
              </button>
            )}
          </div>
        </div>
      ) : null}
    </div>
  )
}
