import { Link } from 'react-router-dom'
import { HiExclamationCircle } from 'react-icons/hi'
import { Card } from '../ui'
import { formatDate } from '../../lib/utils'

export default function OverdueFollowups({ applications }) {
  const overdue = applications
    .filter(a => a.followUpDate && new Date(a.followUpDate) < new Date())
    .sort((a, b) => new Date(a.followUpDate) - new Date(b.followUpDate))

  if (overdue.length === 0) return null

  return (
    <Card className="p-5 border-l-4 border-l-red-400">
      <div className="flex items-center gap-2 mb-3">
        <HiExclamationCircle className="h-5 w-5 text-red-500" />
        <h3 className="text-sm font-medium text-gray-900">Overdue Follow-ups</h3>
        <span className="text-xs bg-red-100 text-red-600 rounded-full px-2 py-0.5">{overdue.length}</span>
      </div>
      <div className="space-y-2">
        {overdue.slice(0, 5).map(app => (
          <Link
            key={app.id}
            to={`/applications/${app.id}`}
            className="flex items-center justify-between text-sm hover:bg-red-50 rounded-lg px-2 py-1.5 -mx-2 transition-colors"
          >
            <span className="font-medium text-gray-900">{app.company}</span>
            <span className="text-gray-500">Follow-up: {formatDate(app.followUpDate)}</span>
          </Link>
        ))}
        {overdue.length > 5 && (
          <Link to="/reminders" className="text-sm text-indigo-600 hover:text-indigo-500 font-medium block mt-2">
            View all {overdue.length} overdue
          </Link>
        )}
      </div>
    </Card>
  )
}
