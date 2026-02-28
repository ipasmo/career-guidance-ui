import React, { useState } from 'react'
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { cn, sortBy } from '@utils/helpers'
import LoadingSpinner from './LoadingSpinner'
import EmptyState from './EmptyState'
import { Search } from 'lucide-react'

export default function DataTable({ columns = [], data = [], loading = false, emptyIcon, emptyText = 'No data found', pageSize = 10, searchable = true, className = '' }) {
  const [sortCol,    setSortCol]    = useState(null)
  const [sortDir,    setSortDir]    = useState('asc')
  const [page,       setPage]       = useState(1)
  const [search,     setSearch]     = useState('')

  const filtered = data.filter(row =>
    !search || columns.some(col => String(row[col.key] ?? '').toLowerCase().includes(search.toLowerCase()))
  )

  const sorted = sortCol ? sortBy(filtered, sortCol, sortDir) : filtered
  const pages  = Math.ceil(sorted.length / pageSize)
  const rows   = sorted.slice((page - 1) * pageSize, page * pageSize)

  const handleSort = (colKey) => {
    if (sortCol === colKey) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortCol(colKey); setSortDir('asc') }
    setPage(1)
  }

  return (
    <div className={cn('card overflow-hidden', className)}>
      {searchable && (
        <div className="p-4 border-b border-slate-100">
          <div className="relative max-w-xs">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
              placeholder="Search..." className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              {columns.map(col => (
                <th key={col.key} className={cn('table-head', col.sortable && 'cursor-pointer hover:bg-slate-100 select-none')} onClick={() => col.sortable && handleSort(col.key)}>
                  <div className="flex items-center gap-1.5">
                    {col.label}
                    {col.sortable && (
                      <span className="flex flex-col">
                        <ChevronUp size={10} className={sortCol === col.key && sortDir === 'asc' ? 'text-primary-600' : 'text-slate-300'} />
                        <ChevronDown size={10} className={sortCol === col.key && sortDir === 'desc' ? 'text-primary-600' : 'text-slate-300'} />
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={columns.length} className="py-12 text-center"><LoadingSpinner size="md" text="Loading..." /></td></tr>
            ) : rows.length === 0 ? (
              <tr><td colSpan={columns.length}><EmptyState icon={emptyIcon} title={emptyText} /></td></tr>
            ) : (
              rows.map((row, i) => (
                <tr key={row.id || i} className="hover:bg-slate-50 transition-colors">
                  {columns.map(col => (
                    <td key={col.key} className="table-cell">
                      {col.render ? col.render(row[col.key], row) : (row[col.key] ?? '—')}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pages > 1 && (
        <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between">
          <p className="text-xs text-slate-500">{(page - 1) * pageSize + 1}–{Math.min(page * pageSize, sorted.length)} of {sorted.length}</p>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-1.5 rounded-lg disabled:opacity-40 hover:bg-slate-100 transition-colors">
              <ChevronLeft size={16} className="text-slate-600" />
            </button>
            {Array.from({ length: Math.min(5, pages) }, (_, i) => {
              const pg = pages <= 5 ? i + 1 : Math.max(1, Math.min(pages - 4, page - 2)) + i
              return (
                <button key={pg} onClick={() => setPage(pg)} className={cn('w-7 h-7 rounded-lg text-xs font-medium transition-colors', pg === page ? 'bg-primary-600 text-white' : 'hover:bg-slate-100 text-slate-600')}>
                  {pg}
                </button>
              )
            })}
            <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages} className="p-1.5 rounded-lg disabled:opacity-40 hover:bg-slate-100 transition-colors">
              <ChevronRight size={16} className="text-slate-600" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
