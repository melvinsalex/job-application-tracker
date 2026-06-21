import { Link } from 'react-router-dom'
import { HiPencil, HiTrash, HiExternalLink } from 'react-icons/hi'
import { formatDate } from '../../lib/utils'
import StatusBadge from './StatusBadge'
import { Button } from '../ui'
import { LOCATION_TYPES } from '../../lib/constants'

export default function ApplicationTable({ applications, onDelete }) {
  if (applications.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-lg font-medium">No applications found</p>
        <p className="text-sm mt-1">Try adjusting your filters or add a new application.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 text-left text-gray-500 font-medium">
            <th className="pb-3 pr-4">Company</th>
            <th className="pb-3 pr-4">Role</th>
            <th className="pb-3 pr-4">Status</th>
            <th className="pb-3 pr-4">Date Applied</th>
            <th className="pb-3 pr-4">Location</th>
            <th className="pb-3 pr-4">Salary</th>
            <th className="pb-3 pr-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map(app => (
            <tr key={app.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
              <td className="py-3 pr-4">
                <Link to={`/applications/${app.id}`} className="font-medium text-gray-900 hover:text-indigo-600">
                  {app.company}
                </Link>
              </td>
              <td className="py-3 pr-4 text-gray-600">{app.jobTitle}</td>
              <td className="py-3 pr-4"><StatusBadge status={app.status} /></td>
              <td className="py-3 pr-4 text-gray-500">{formatDate(app.dateApplied)}</td>
              <td className="py-3 pr-4">
                <span className="text-gray-600">{app.location}</span>
                <span className="text-gray-400 text-xs ml-1">
                  ({LOCATION_TYPES.includes(app.locationType) ? app.locationType : 'remote'})
                </span>
              </td>
              <td className="py-3 pr-4 text-gray-600">
                {app.salaryMin ? `$${(app.salaryMin / 1000).toFixed(0)}k` : '-'}
                {app.salaryMax ? ` - $${(app.salaryMax / 1000).toFixed(0)}k` : ''}
              </td>
              <td className="py-3 pr-2">
                <div className="flex items-center gap-1">
                  <Link to={`/applications/${app.id}`}>
                    <Button variant="ghost" size="sm"><HiExternalLink className="h-4 w-4" /></Button>
                  </Link>
                  <Link to={`/applications/${app.id}/edit`}>
                    <Button variant="ghost" size="sm"><HiPencil className="h-4 w-4" /></Button>
                  </Link>
                  <Button variant="ghost" size="sm" onClick={() => onDelete(app.id)}>
                    <HiTrash className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
