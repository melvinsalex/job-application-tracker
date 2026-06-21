import { STATUSES, LOCATION_TYPES } from '../../lib/constants'
import { HiSearch } from 'react-icons/hi'

export default function FilterPanel({ filters, onChange }) {
  const update = (key) => (e) => onChange({ ...filters, [key]: e.target.value })

  const clearFilters = () => {
    onChange({ search: '', status: '', locationType: '' })
  }

  const hasFilters = filters.search || filters.status || filters.locationType

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative flex-1 min-w-[200px] max-w-sm">
        <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
        <input
          type="text"
          placeholder="Search company or role..."
          value={filters.search}
          onChange={update('search')}
          className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>
      <select
        value={filters.status}
        onChange={update('status')}
        className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        <option value="">All statuses</option>
        {STATUSES.map(s => (
          <option key={s.value} value={s.value}>{s.label}</option>
        ))}
      </select>
      <select
        value={filters.locationType}
        onChange={update('locationType')}
        className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        <option value="">All locations</option>
        {LOCATION_TYPES.map(t => (
          <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
        ))}
      </select>
      {hasFilters && (
        <button onClick={clearFilters} className="text-sm text-indigo-600 hover:text-indigo-500 font-medium cursor-pointer">
          Clear filters
        </button>
      )}
    </div>
  )
}
