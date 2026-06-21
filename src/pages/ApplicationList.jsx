import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HiPlus } from 'react-icons/hi'
import { Button, Spinner } from '../components/ui'
import FilterPanel from '../components/applications/FilterPanel'
import ApplicationTable from '../components/applications/ApplicationTable'
import { useApplications, useDeleteApplication } from '../hooks/useApplications'

export default function ApplicationList() {
  const [filters, setFilters] = useState({ search: '', status: '', locationType: '' })
  const { data: applications, isLoading } = useApplications(filters)
  const deleteMutation = useDeleteApplication()

  const handleDelete = (id) => {
    if (window.confirm('Delete this application?')) {
      deleteMutation.mutate(id)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Applications</h1>
        <Link to="/applications/new">
          <Button>
            <HiPlus className="h-4 w-4" />
            Add Application
          </Button>
        </Link>
      </div>
      <div className="mb-4">
        <FilterPanel filters={filters} onChange={setFilters} />
      </div>
      {isLoading ? (
        <div className="flex justify-center py-12"><Spinner className="h-8 w-8" /></div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <ApplicationTable applications={applications || []} onDelete={handleDelete} />
        </div>
      )}
    </div>
  )
}
