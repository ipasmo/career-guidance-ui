import React, { useState, useMemo } from 'react'
import { Search, Filter, SortAsc, Zap, TrendingUp, X } from 'lucide-react'
import PageHeader from '@components/common/PageHeader'
import CareerCard from '@components/common/CareerCard'
import FilterBar from '@components/common/FilterBar'
import SearchInput from '@components/common/SearchInput'
import EmptyState from '@components/common/EmptyState'
import Badge from '@components/common/Badge'
import { CAREERS } from '@data/academicData'
import { useStudentStore } from '@store'
import { cn } from '@utils/helpers'

const FIELDS   = ['All', 'Engineering', 'Medical', 'Business', 'Design', 'Law', 'Science', 'Arts']
const DEMANDS  = ['All', 'Very High', 'High', 'Moderate']
const SORTS    = [
  { label: 'Match %',   value: 'match'  },
  { label: 'Salary',    value: 'salary' },
  { label: 'Demand',    value: 'demand' },
  { label: 'Name A-Z',  value: 'name'   },
]

export default function CareerExplorer() {
  const { savedCareers, toggleSavedCareer } = useStudentStore()
  const [search, setSearch]     = useState('')
  const [field, setField]       = useState('All')
  const [demand, setDemand]     = useState('All')
  const [sort, setSort]         = useState('match')
  const [view, setView]         = useState('grid') // grid | list

  const filtered = useMemo(() => {
    let list = [...CAREERS]
    if (search)        list = list.filter(c => c.title.toLowerCase().includes(search.toLowerCase()) || c.description?.toLowerCase().includes(search.toLowerCase()))
    if (field  !== 'All') list = list.filter(c => c.field === field)
    if (demand !== 'All') list = list.filter(c => c.demand === demand)
    if (sort === 'match')  list.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0))
    if (sort === 'salary') list.sort((a, b) => (b.avgSalary || 0) - (a.avgSalary || 0))
    if (sort === 'name')   list.sort((a, b) => a.title.localeCompare(b.title))
    return list
  }, [search, field, demand, sort])

  return (
    <div className="space-y-5">
      <PageHeader title="Career Explorer" subtitle={`Discover ${CAREERS.length}+ career paths matched to your profile`}
        actions={
          <div className="flex items-center gap-2">
            <Badge variant="primary">{filtered.length} careers</Badge>
          </div>
        }
      />

      {/* Filters */}
      <div className="card space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <SearchInput value={search} onChange={setSearch} placeholder="Search careers..." className="flex-1" />
          <select value={sort} onChange={e => setSort(e.target.value)}
            className="input w-40 text-sm cursor-pointer">
            {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="text-xs text-slate-500 self-center font-medium">Field:</span>
          <FilterBar options={FIELDS} value={field} onChange={setField} />
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="text-xs text-slate-500 self-center font-medium">Demand:</span>
          <FilterBar options={DEMANDS} value={demand} onChange={setDemand} />
        </div>
        {(field !== 'All' || demand !== 'All' || search) && (
          <button onClick={() => { setField('All'); setDemand('All'); setSearch('') }}
            className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1 transition-colors">
            <X size={12} /> Clear filters
          </button>
        )}
      </div>

      {/* Career grid */}
      {filtered.length === 0 ? (
        <EmptyState icon={<Search size={40} />} title="No careers found"
          description="Try adjusting your filters or search query" />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map(career => (
            <CareerCard
              key={career.id}
              career={career}
              isSaved={savedCareers?.includes(career.id)}
              onSave={() => toggleSavedCareer(career.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
