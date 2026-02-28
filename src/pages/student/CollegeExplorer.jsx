import React, { useState, useMemo } from 'react'
import { Search, X } from 'lucide-react'
import PageHeader from '@components/common/PageHeader'
import CollegeCard from '@components/common/CollegeCard'
import FilterBar from '@components/common/FilterBar'
import SearchInput from '@components/common/SearchInput'
import EmptyState from '@components/common/EmptyState'
import Badge from '@components/common/Badge'
import { INSTITUTIONS } from '@data/academicData'
import { useStudentStore } from '@store'

const TYPES     = ['All', 'IIT', 'NIT', 'IIIT', 'Private', 'Government', 'Deemed']
const LOCATIONS = ['All', 'Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune']
const FEE_RANGES = ['All', 'Under 1L', '1L - 5L', '5L - 10L', 'Above 10L']

export default function CollegeExplorer() {
  const { savedColleges, toggleSavedCollege } = useStudentStore()
  const [search, setSearch]   = useState('')
  const [type, setType]       = useState('All')
  const [location, setLoc]    = useState('All')
  const [feeRange, setFee]    = useState('All')

  const filtered = useMemo(() => {
    let list = [...INSTITUTIONS]
    if (search)            list = list.filter(c => c.name.toLowerCase().includes(search.toLowerCase()))
    if (type !== 'All')    list = list.filter(c => c.type === type)
    if (location !== 'All')list = list.filter(c => c.location?.includes(location))
    return list
  }, [search, type, location, feeRange])

  const hasFilters = type !== 'All' || location !== 'All' || feeRange !== 'All' || search

  return (
    <div className="space-y-5">
      <PageHeader title="College Explorer" subtitle={`Search and compare ${INSTITUTIONS.length}+ top institutions across India`}
        actions={<Badge variant="primary">{filtered.length} colleges</Badge>}
      />
      <div className="card space-y-3">
        <SearchInput value={search} onChange={setSearch} placeholder="Search colleges..." />
        <div className="flex flex-wrap gap-2">
          <span className="text-xs font-medium text-slate-500 self-center">Type:</span>
          <FilterBar options={TYPES} value={type} onChange={setType} />
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="text-xs font-medium text-slate-500 self-center">Location:</span>
          <FilterBar options={LOCATIONS} value={location} onChange={setLoc} />
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="text-xs font-medium text-slate-500 self-center">Fees:</span>
          <FilterBar options={FEE_RANGES} value={feeRange} onChange={setFee} />
        </div>
        {hasFilters && (
          <button onClick={() => { setType('All'); setLoc('All'); setFee('All'); setSearch('') }}
            className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1 transition-colors">
            <X size={12} /> Clear filters
          </button>
        )}
      </div>
      {filtered.length === 0 ? (
        <EmptyState icon={<Search size={40} />} title="No colleges found" description="Try adjusting your filters" />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map(college => (
            <CollegeCard key={college.id} college={college}
              isSaved={savedColleges?.includes(college.id)}
              onSave={() => toggleSavedCollege(college.id)} />
          ))}
        </div>
      )}
    </div>
  )
}
