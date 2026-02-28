import React, { useState, useMemo } from 'react'
import { CheckCircle, ArrowRight, ChevronDown, ChevronUp, Star } from 'lucide-react'
import PageHeader from '@components/common/PageHeader'
import Badge from '@components/common/Badge'
import ProgressBar from '@components/common/ProgressBar'
import ScoreRing from '@components/common/ScoreRing'
import { STREAMS } from '@data/academicData'
import { cn } from '@utils/helpers'

const QUIZ_QUESTIONS = [
  { id: 1, question: 'Which subjects do you enjoy the most?',
    options: [
      { label: 'Physics, Maths & Chemistry', streams: ['PCM', 'PCMB', 'Science-CS'] },
      { label: 'Biology & Chemistry', streams: ['PCB', 'PCMB'] },
      { label: 'Commerce, Accounts & Economics', streams: ['Commerce-Maths', 'Commerce-IP'] },
      { label: 'History, Literature & Social Studies', streams: ['Humanities-Psy', 'Humanities-Eco'] },
      { label: 'Computers, Design & Media', streams: ['Science-CS', 'Vocational-IT', 'Vocational-Media'] },
    ]},
  { id: 2, question: 'What kind of career interests you most?',
    options: [
      { label: 'Engineer / Scientist / Doctor', streams: ['PCM', 'PCB', 'PCMB'] },
      { label: 'CA / Finance / Management', streams: ['Commerce-Maths', 'Commerce-IP'] },
      { label: 'Lawyer / IAS / Journalist', streams: ['Humanities-Psy', 'Humanities-Eco'] },
      { label: 'Software Developer / Game Designer', streams: ['Science-CS', 'Vocational-IT'] },
      { label: 'Actor / Filmmaker / Content Creator', streams: ['Vocational-Media', 'Humanities-Psy'] },
    ]},
  { id: 3, question: 'How comfortable are you with Maths?',
    options: [
      { label: 'Love it — my strongest subject',    streams: ['PCM', 'Science-CS', 'Commerce-Maths'] },
      { label: 'OK with basics but prefer bio/sci',  streams: ['PCB', 'PCMB'] },
      { label: 'Prefer applied maths (accounting)',  streams: ['Commerce-Maths', 'Commerce-IP'] },
      { label: 'Not really a maths person',          streams: ['Humanities-Psy', 'Humanities-Eco', 'Vocational-Media'] },
    ]},
  { id: 4, question: 'Are you interested in competitive entrance exams like JEE / NEET?',
    options: [
      { label: 'Yes — targeting JEE / BITSAT',    streams: ['PCM', 'PCMB'] },
      { label: 'Yes — targeting NEET',             streams: ['PCB', 'PCMB'] },
      { label: 'No — prefer skill-based path',     streams: ['Vocational-IT', 'Vocational-Media'] },
      { label: 'Prefer management / law entries',  streams: ['Commerce-Maths', 'Humanities-Eco'] },
    ]},
]

function StreamResult({ stream, score }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={cn('card border-2 transition-all', score >= 70 ? 'border-primary-300 bg-primary-50/40' : 'border-slate-200')}>
      <div className="flex items-center gap-4" onClick={() => setOpen(!open)}>
        <ScoreRing score={score} size={64} strokeWidth={6} />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-lg">{stream.icon}</span>
            <h3 className="font-semibold text-slate-800">{stream.name}</h3>
            {score >= 80 && <Badge variant="success" size="sm">Best Match</Badge>}
            {score >= 60 && score < 80 && <Badge variant="primary" size="sm">Good Fit</Badge>}
          </div>
          <p className="text-sm text-slate-500 mt-0.5">{stream.description}</p>
        </div>
        <button className="text-slate-400 hover:text-slate-600 transition-colors ml-2">
          {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
      </div>
      {open && (
        <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <div className="font-medium text-slate-700 mb-1">Core Subjects</div>
            <div className="flex flex-wrap gap-1">
              {stream.subjects?.map(s => <Badge key={s} variant="slate" size="sm">{s}</Badge>)}
            </div>
          </div>
          <div>
            <div className="font-medium text-slate-700 mb-1">Career Options</div>
            <div className="flex flex-wrap gap-1">
              {stream.careers?.slice(0,4).map(c => <Badge key={c} variant="primary" size="sm">{c}</Badge>)}
            </div>
          </div>
          <div>
            <div className="font-medium text-slate-700 mb-1">Top Exams</div>
            <div className="flex flex-wrap gap-1">
              {stream.exams?.slice(0,3).map(e => <Badge key={e} variant="amber" size="sm">{e}</Badge>)}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function StreamSelector() {
  const [qIdx, setQIdx]       = useState(0)
  const [answers, setAnswers] = useState({})
  const [phase, setPhase]     = useState('quiz') // quiz | results

  const scores = useMemo(() => {
    const map = {}
    STREAMS.forEach(s => { map[s.id] = 0 })
    QUIZ_QUESTIONS.forEach(q => {
      const ans = answers[q.id]
      if (ans !== undefined) {
        ans.streams.forEach(sid => { if (map[sid] !== undefined) map[sid] += 25 })
      }
    })
    return Object.entries(map).map(([id, score]) => ({ id, score: Math.min(score, 100) }))
      .sort((a, b) => b.score - a.score)
  }, [answers])

  const q = QUIZ_QUESTIONS[qIdx]

  if (phase === 'results') {
    return (
      <div className="space-y-5 max-w-3xl mx-auto">
        <PageHeader title="Your Stream Recommendations"
          subtitle="Based on your interests, strengths and career goals" />
        <div className="space-y-3">
          {scores.map(({ id, score }) => {
            const stream = STREAMS.find(s => s.id === id)
            return stream ? <StreamResult key={id} stream={stream} score={score} /> : null
          })}
        </div>
        <button onClick={() => { setPhase('quiz'); setQIdx(0); setAnswers({}) }}
          className="btn-outline w-full justify-center">
          Retake Quiz
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <PageHeader title="Stream Selector" subtitle="Answer 4 quick questions to find your best-fit stream" />

      {/* Progress */}
      <div>
        <div className="flex justify-between text-xs text-slate-500 mb-1">
          <span>Question {qIdx + 1} of {QUIZ_QUESTIONS.length}</span>
          <span>{Math.round(((qIdx) / QUIZ_QUESTIONS.length) * 100)}%</span>
        </div>
        <ProgressBar value={Math.round(((qIdx) / QUIZ_QUESTIONS.length) * 100)} color="primary" animated />
      </div>

      <div className="card space-y-5 animate-fadeIn">
        <h2 className="text-lg font-semibold text-slate-800">{q.question}</h2>
        <div className="space-y-2">
          {q.options.map((opt, i) => (
            <button key={i} onClick={() => setAnswers(p => ({ ...p, [q.id]: opt }))}
              className={cn('w-full text-left px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all flex items-center gap-3',
                answers[q.id]?.label === opt.label
                  ? 'border-primary-500 bg-primary-50 text-primary-700 shadow-sm'
                  : 'border-slate-200 hover:border-primary-300 hover:bg-primary-50/50 text-slate-700'
              )}>
              <div className={cn('w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center',
                answers[q.id]?.label === opt.label ? 'border-primary-500 bg-primary-500' : 'border-slate-300')}>
                {answers[q.id]?.label === opt.label && <div className="w-2 h-2 bg-white rounded-full" />}
              </div>
              {opt.label}
            </button>
          ))}
        </div>
        <div className="flex justify-between">
          <button onClick={() => setQIdx(p => Math.max(0, p - 1))} disabled={qIdx === 0}
            className="btn-outline disabled:opacity-40">Back</button>
          {qIdx < QUIZ_QUESTIONS.length - 1 ? (
            <button onClick={() => setQIdx(p => p + 1)} disabled={!answers[q.id]}
              className="btn-primary disabled:opacity-40">
              Next <ArrowRight size={15} />
            </button>
          ) : (
            <button onClick={() => setPhase('results')} disabled={!answers[q.id]}
              className="btn-primary disabled:opacity-40">
              See Results <CheckCircle size={15} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
