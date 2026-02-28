import React, { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Sparkles, RefreshCcw, Loader } from 'lucide-react'
import PageHeader from '@components/common/PageHeader'
import Badge from '@components/common/Badge'
import { cn } from '@utils/helpers'

const SUGGESTED  = [
  'What stream should I choose after 10th?',
  'What are the best engineering colleges in India?',
  'How do I prepare for JEE Main?',
  'What is the scope of Data Science?',
  'Compare B.Tech CSE vs BCA',
  'What career suits an INTJ personality?',
]

const RESPONSES = {
  default: `Great question! Based on your profile, I recommend exploring science (PCM) if you enjoy maths and physics, or commerce if you have an interest in economics and business. Would you like me to explain each stream in detail?`,
  stream: `For stream selection after 10th, consider your subjects scores, your interests, and your target career. Science (PCM) leads to Engineering/Tech careers, Science (PCB) leads to Medical, Commerce leads to CA/MBA/Finance, and Arts leads to Law/Civil Services/Media. Which career excites you the most?`,
  college: `Top engineering colleges in India include IIT Bombay, IIT Delhi, IIT Madras, IIT Kanpur, and BITS Pilani. For admissions, you'll primarily need a strong JEE Main/Advanced score. Would you like tips on how to prepare?`,
  jee: `JEE Main preparation tips:\n1. Master NCERT for Physics, Chemistry, Maths\n2. Solve previous years papers (last 10 years)\n3. Take weekly mock tests\n4. Focus on high-weight chapters: Mechanics, Waves, Organic Chemistry, Calculus\n5. Use apps like Khan Academy + Vedantu for weak topics\n\nWhat's your current preparation level?`,
  datascience: `Data Science is an excellent career choice with very high demand! Key skills needed: Python, SQL, Statistics, Machine Learning, and Data Visualization. Average salary ranges from ₹6–25 LPA in India and $80K–$150K internationally. Top companies: Google, Amazon, Netflix, TCS, Infosys. Would you like a complete roadmap to become a Data Scientist?`,
}

function pickResponse(msg) {
  const m = msg.toLowerCase()
  if (m.includes('stream') || m.includes('10th') || m.includes('11th')) return RESPONSES.stream
  if (m.includes('college') || m.includes('iit') || m.includes('bits')) return RESPONSES.college
  if (m.includes('jee') || m.includes('prepare')) return RESPONSES.jee
  if (m.includes('data science') || m.includes('scope')) return RESPONSES.datascience
  return RESPONSES.default
}

function Message({ msg }) {
  const isBot = msg.role === 'bot'
  return (
    <div className={cn('flex gap-3', isBot ? '' : 'flex-row-reverse')}>
      <div className={cn('w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
        isBot ? 'bg-primary-100' : 'bg-slate-200')}>
        {isBot ? <Bot size={16} className="text-primary-600" /> : <User size={16} className="text-slate-600" />}
      </div>
      <div className={cn('max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap',
        isBot
          ? 'bg-white border border-slate-200 text-slate-700 rounded-tl-sm shadow-sm'
          : 'bg-primary-600 text-white rounded-tr-sm')}>
        {msg.text}
      </div>
    </div>
  )
}

export default function AIAdvisor() {
  const [messages, setMessages] = useState([
    { id: 1, role: 'bot', text: `Hello! 👋 I'm your AI Career Advisor. I can help you with stream selection, career guidance, college recommendations, entrance exam tips, and more.\n\nWhat would you like to explore today?` }
  ])
  const [input, setInput]     = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef             = useRef(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const sendMessage = async (text) => {
    if (!text.trim()) return
    const userMsg = { id: Date.now(), role: 'user', text: text.trim() }
    setMessages(p => [...p, userMsg])
    setInput('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 900 + Math.random() * 600))
    const botMsg = { id: Date.now() + 1, role: 'bot', text: pickResponse(text) }
    setMessages(p => [...p, botMsg])
    setLoading(false)
  }

  const handleSubmit = (e) => { e.preventDefault(); sendMessage(input) }

  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-180px)] md:max-h-[calc(100vh-140px)]">
      <PageHeader title="AI Career Advisor" subtitle="Get personalised guidance powered by AI"
        actions={
          <button onClick={() => setMessages(messages.slice(0,1))}
            className="btn-outline text-sm"><RefreshCcw size={14} /> New chat</button>
        }
      />

      {/* Suggested prompts */}
      <div className="flex gap-2 flex-wrap mb-4">
        {SUGGESTED.map(s => (
          <button key={s} onClick={() => sendMessage(s)}
            className="text-xs bg-primary-50 text-primary-700 hover:bg-primary-100 transition-colors px-3 py-1.5 rounded-full border border-primary-200 font-medium">
            {s}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto bg-slate-50 rounded-2xl border border-slate-200 p-4 space-y-4">
        {messages.map(m => <Message key={m.id} msg={m} />)}
        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
              <Bot size={16} className="text-primary-600" />
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
              <div className="flex gap-1 items-center">
                <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
        <input type="text" value={input} onChange={e => setInput(e.target.value)}
          placeholder="Ask me anything about your career journey..."
          className="input flex-1" />
        <button type="submit" disabled={!input.trim() || loading}
          className="btn-primary px-4 disabled:opacity-50">
          <Send size={16} />
        </button>
      </form>
      <p className="text-[10px] text-slate-400 text-center mt-2">
        <Sparkles size={10} className="inline mr-1" />AI responses are illustrative. Consult a certified counselor for critical decisions.
      </p>
    </div>
  )
}
