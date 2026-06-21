import { useParams, useNavigate, Link } from 'react-router-dom'
import { HiArrowLeft, HiPencil, HiTrash, HiExternalLink } from 'react-icons/hi'
import { Button, Card, Spinner } from '../components/ui'
import StatusBadge from '../components/applications/StatusBadge'
import { useApplication, useDeleteApplication } from '../hooks/useApplications'
import { formatDate } from '../lib/utils'
import { LOCATION_TYPES } from '../lib/constants'

function DetailRow({ label, value }) {
  return (
    <div className="flex items-start gap-2 py-2">
      <span className="text-sm text-gray-500 w-32 shrink-0">{label}</span>
      <span className="text-sm text-gray-900">{value || '-'}</span>
    </div>
  )
}

export default function ApplicationDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: app, isLoading } = useApplication(id)
  const deleteMutation = useDeleteApplication()

  if (isLoading) {
    return <div className="flex justify-center py-12"><Spinner className="h-8 w-8" /></div>
  }

  if (!app) {
    return (
      <div className="text-center py-12">
        <p className="text-lg font-medium text-gray-500">Application not found</p>
        <Link to="/applications" className="text-indigo-600 hover:text-indigo-500 text-sm mt-2 inline-block">Back to applications</Link>
      </div>
    )
  }

  const handleDelete = async () => {
    if (window.confirm('Delete this application?')) {
      await deleteMutation.mutateAsync(id)
      navigate('/applications')
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <Link to="/applications" className="text-gray-400 hover:text-gray-600">
          <HiArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">{app.company}</h1>
        <StatusBadge status={app.status} />
      </div>
      <Card className="p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
          <DetailRow label="Job Title" value={app.jobTitle} />
          <DetailRow label="Date Applied" value={formatDate(app.dateApplied)} />
          <DetailRow label="Location" value={app.location} />
          <DetailRow label="Location Type" value={LOCATION_TYPES.includes(app.locationType) ? app.locationType.charAt(0).toUpperCase() + app.locationType.slice(1) : '-'} />
          <DetailRow label="Salary" value={app.salaryMin ? `$${(app.salaryMin / 1000).toFixed(0)}k - $${(app.salaryMax / 1000).toFixed(0)}k` : '-'} />
          <DetailRow label="Follow-up" value={app.followUpDate ? formatDate(app.followUpDate) : '-'} />
          <DetailRow label="Job URL" value={
            app.jobUrl ? (
              <a href={app.jobUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-500 inline-flex items-center gap-1">
                View posting <HiExternalLink className="h-3 w-3" />
              </a>
            ) : '-'
          } />
        </div>
        {(app.notes || app.coverLetter) && (
          <>
            {app.notes && (
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Notes</h3>
                <p className="text-sm text-gray-900 whitespace-pre-wrap bg-gray-50 rounded-lg p-3">{app.notes}</p>
              </div>
            )}
            {app.coverLetter && (
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Cover Letter</h3>
                <p className="text-sm text-gray-900 whitespace-pre-wrap bg-gray-50 rounded-lg p-3">{app.coverLetter}</p>
              </div>
            )}
          </>
        )}
        <div className="flex items-center gap-3 pt-4 border-t">
          <Link to={`/applications/${app.id}/edit`}>
            <Button variant="secondary" size="sm">
              <HiPencil className="h-4 w-4" /> Edit
            </Button>
          </Link>
          <Button variant="danger" size="sm" onClick={handleDelete}>
            <HiTrash className="h-4 w-4" /> Delete
          </Button>
        </div>
      </Card>
    </div>
  )
}
