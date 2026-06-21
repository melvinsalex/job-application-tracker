import { Link } from 'react-router-dom'
import { HiCheckCircle, HiExclamationCircle } from 'react-icons/hi'
import { Button, Card, Spinner } from '../components/ui'
import StatusBadge from '../components/applications/StatusBadge'
import { useApplications, useUpdateApplication } from '../hooks/useApplications'
import { formatDate, isOverdue, daysUntil } from '../lib/utils'

export default function Reminders() {
  const { data: applications, isLoading } = useApplications()
  const updateMutation = useUpdateApplication()

  if (isLoading) {
    return <div className="flex justify-center py-12"><Spinner className="h-8 w-8" /></div>
  }

  const apps = (applications || [])
    .filter(a => a.followUpDate)
    .sort((a, b) => new Date(a.followUpDate) - new Date(b.followUpDate))

  const handleMarkFollowedUp = async (id) => {
    await updateMutation.mutateAsync({ id, data: { followUpDate: null } })
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Follow-ups</h1>
      {apps.length === 0 ? (
        <Card className="p-8 text-center">
          <HiCheckCircle className="h-10 w-10 text-green-400 mx-auto mb-2" />
          <p className="text-gray-500 font-medium">No pending follow-ups</p>
          <p className="text-sm text-gray-400 mt-1">Set a follow-up date on any application to see it here.</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {apps.map(app => {
            const overdue = isOverdue(app.followUpDate)
            const days = daysUntil(app.followUpDate)
            return (
              <Card key={app.id} className={`p-4 flex items-center justify-between gap-4 ${overdue ? 'border-l-4 border-l-red-400' : ''}`}>
                <div className="flex items-center gap-4 min-w-0">
                  {overdue ? (
                    <HiExclamationCircle className="h-6 w-6 text-red-500 shrink-0" />
                  ) : (
                    <HiCheckCircle className="h-6 w-6 text-gray-300 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <Link to={`/applications/${app.id}`} className="font-medium text-gray-900 hover:text-indigo-600">
                      {app.company}
                    </Link>
                    <p className="text-sm text-gray-500">{app.jobTitle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <StatusBadge status={app.status} />
                  <span className={`text-sm whitespace-nowrap ${overdue ? 'text-red-600 font-medium' : 'text-gray-500'}`}>
                    {overdue ? `Overdue ${Math.abs(days)}d` : `${days}d left`}
                    <br />
                    <span className="text-xs">{formatDate(app.followUpDate)}</span>
                  </span>
                  <Button variant="secondary" size="sm" onClick={() => handleMarkFollowedUp(app.id)}>
                    Mark done
                  </Button>
                </div>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
