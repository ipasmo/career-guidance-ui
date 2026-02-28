import React, { useCallback, useMemo, useState } from 'react'
import ReactFlow, {
  Background, Controls, MiniMap,
  useNodesState, useEdgesState, addEdge,
  Handle, Position
} from 'reactflow'
import 'reactflow/dist/style.css'
import { Download, ZoomIn, Filter, BookOpen, Briefcase, GraduationCap, FlaskConical } from 'lucide-react'
import PageHeader from '@components/common/PageHeader'
import Badge from '@components/common/Badge'
import { STREAMS, DEGREES, PG_PROGRAMS } from '@data/academicData'
import { cn } from '@utils/helpers'

const NODE_COLORS = {
  start:    { bg: '#f0fdf4', border: '#4ade80', text: '#166534' },
  stream:   { bg: '#eff6ff', border: '#60a5fa', text: '#1e40af' },
  degree:   { bg: '#faf5ff', border: '#a78bfa', text: '#4c1d95' },
  pg:       { bg: '#fff7ed', border: '#fb923c', text: '#7c2d12' },
  career:   { bg: '#fdf2f8', border: '#f472b6', text: '#831843' },
  exam:     { bg: '#fffbeb', border: '#fbbf24', text: '#78350f' },
}

function NodeCard({ data }) {
  const c = NODE_COLORS[data.type] || NODE_COLORS.start
  return (
    <div style={{ backgroundColor: c.bg, borderColor: c.border, color: c.text }}
      className="border-2 rounded-xl px-4 py-3 min-w-[140px] max-w-[180px] shadow-sm hover:shadow-md transition-shadow">
      <Handle type="target" position={Position.Top} className="opacity-0" />
      <div className="flex items-center gap-2">
        <span className="text-lg">{data.icon}</span>
        <div>
          <div className="font-semibold text-xs leading-tight">{data.label}</div>
          {data.sub && <div className="text-[10px] opacity-70 mt-0.5">{data.sub}</div>}
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="opacity-0" />
    </div>
  )
}

const nodeTypes = { custom: NodeCard }

const initialNodes = [
  { id: '1', type: 'custom', position: { x: 300, y: 0 },   data: { label: '10th Grade', icon: '📚', type: 'start', sub: 'Foundation' } },
  // Streams
  { id: '2', type: 'custom', position: { x: 80,  y: 130 }, data: { label: 'Science (PCM)', icon: '⚗️', type: 'stream', sub: 'Physics · Chemistry · Maths' } },
  { id: '3', type: 'custom', position: { x: 300, y: 130 }, data: { label: 'Commerce', icon: '📈', type: 'stream', sub: 'Accountancy · Economics' } },
  { id: '4', type: 'custom', position: { x: 520, y: 130 }, data: { label: 'Arts / Humanities', icon: '🎭', type: 'stream', sub: 'History · Psy · Sociology' } },
  // Degrees
  { id: '5', type: 'custom', position: { x: 20,  y: 290 }, data: { label: 'B.Tech / B.E.', icon: '🔧', type: 'degree', sub: 'Engineering' } },
  { id: '6', type: 'custom', position: { x: 200, y: 290 }, data: { label: 'MBBS / BDS', icon: '🩺', type: 'degree', sub: 'Medical' } },
  { id: '7', type: 'custom', position: { x: 360, y: 290 }, data: { label: 'B.Com / BBA', icon: '💼', type: 'degree', sub: 'Business' } },
  { id: '8', type: 'custom', position: { x: 530, y: 290 }, data: { label: 'BA / BSc', icon: '🎓', type: 'degree', sub: 'Arts & Science' } },
  // Exams
  { id: '9', type: 'custom', position: { x: 20,  y: 450 }, data: { label: 'JEE / BITSAT', icon: '✏️', type: 'exam', sub: 'Entrance Exam' } },
  { id: '10',type: 'custom', position: { x: 200, y: 450 }, data: { label: 'NEET', icon: '✏️', type: 'exam', sub: 'Medical Entrance' } },
  { id: '11',type: 'custom', position: { x: 360, y: 450 }, data: { label: 'CAT / MAT', icon: '✏️', type: 'exam', sub: 'MBA Entrance' } },
  // PG
  { id: '12',type: 'custom', position: { x: 80,  y: 600 }, data: { label: 'M.Tech / MS', icon: '🔬', type: 'pg', sub: 'Post-Graduation' } },
  { id: '13',type: 'custom', position: { x: 280, y: 600 }, data: { label: 'MBA', icon: '📊', type: 'pg', sub: 'Management' } },
  { id: '14',type: 'custom', position: { x: 480, y: 600 }, data: { label: 'MA / MSc', icon: '🎓', type: 'pg', sub: 'Post-Graduation' } },
  // Careers
  { id: '15',type: 'custom', position: { x: 40,  y: 750 }, data: { label: 'Software Engineer', icon: '💻', type: 'career', sub: '₹8–30 LPA' } },
  { id: '16',type: 'custom', position: { x: 220, y: 750 }, data: { label: 'Doctor / Surgeon', icon: '🏥', type: 'career', sub: '₹8–50 LPA' } },
  { id: '17',type: 'custom', position: { x: 400, y: 750 }, data: { label: 'Business Analyst', icon: '📉', type: 'career', sub: '₹6–25 LPA' } },
  { id: '18',type: 'custom', position: { x: 560, y: 750 }, data: { label: 'Civil Services', icon: '🏛️', type: 'career', sub: 'UPSC' } },
]

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: '#60a5fa' } },
  { id: 'e1-3', source: '1', target: '3', animated: true, style: { stroke: '#60a5fa' } },
  { id: 'e1-4', source: '1', target: '4', animated: true, style: { stroke: '#60a5fa' } },
  { id: 'e2-5', source: '2', target: '5', style: { stroke: '#a78bfa' } },
  { id: 'e2-6', source: '2', target: '6', style: { stroke: '#a78bfa' } },
  { id: 'e3-7', source: '3', target: '7', style: { stroke: '#a78bfa' } },
  { id: 'e4-8', source: '4', target: '8', style: { stroke: '#a78bfa' } },
  { id: 'e5-9', source: '5', target: '9', style: { stroke: '#fbbf24', strokeDasharray: '5,5' } },
  { id: 'e6-10',source: '6', target: '10',style: { stroke: '#fbbf24', strokeDasharray: '5,5' } },
  { id: 'e7-11',source: '7', target: '11',style: { stroke: '#fbbf24', strokeDasharray: '5,5' } },
  { id: 'e9-12', source: '9', target: '12', style: { stroke: '#fb923c' } },
  { id: 'e11-13',source: '11', target: '13',style: { stroke: '#fb923c' } },
  { id: 'e8-14', source: '8', target: '14', style: { stroke: '#fb923c' } },
  { id: 'e12-15',source: '12', target: '15',style: { stroke: '#f472b6' } },
  { id: 'e10-16',source: '10', target: '16',style: { stroke: '#f472b6' } },
  { id: 'e13-17',source: '13', target: '17',style: { stroke: '#f472b6' } },
  { id: 'e14-18',source: '14', target: '18',style: { stroke: '#f472b6' } },
]

const legendItems = [
  { type: 'start',  label: 'Foundation' },
  { type: 'stream', label: 'Stream' },
  { type: 'degree', label: 'Degree' },
  { type: 'exam',   label: 'Entrance Exam' },
  { type: 'pg',     label: 'Post-Graduation' },
  { type: 'career', label: 'Career' },
]

export default function Roadmap() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes)
  const [edges, , onEdgesChange] = useEdgesState(initialEdges)

  return (
    <div className="h-full flex flex-col gap-4">
      <PageHeader title="Career Roadmap" subtitle="Visualise your complete academic-to-career journey"
        actions={
          <button className="btn-outline text-sm"><Download size={15} /> Export PNG</button>
        }
      />

      {/* Legend */}
      <div className="card flex flex-wrap gap-3">
        {legendItems.map(item => {
          const c = NODE_COLORS[item.type]
          return (
            <div key={item.type} className="flex items-center gap-1.5 text-xs font-medium"
              style={{ color: c.text }}>
              <div className="w-3 h-3 rounded" style={{ backgroundColor: c.border }} />
              {item.label}
            </div>
          )
        })}
        <div className="flex items-center gap-1.5 text-xs font-medium text-amber-700 ml-2">
          <div className="w-6 h-0.5 border-t-2 border-dashed border-amber-400" /> Entrance Exam required
        </div>
      </div>

      {/* Flow canvas */}
      <div className="flex-1 rounded-2xl overflow-hidden border border-slate-200 min-h-[600px]">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          minZoom={0.3}
          maxZoom={1.5}
          attributionPosition="bottom-right"
        >
          <Background color="#e2e8f0" gap={20} />
          <Controls className="!rounded-xl !shadow-md !border-slate-200" />
          <MiniMap nodeStrokeWidth={2} zoomable pannable className="!rounded-xl !shadow-md" />
        </ReactFlow>
      </div>
    </div>
  )
}
