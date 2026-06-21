import { useParams, useNavigate } from 'react-router-dom'
import { Spinner } from '../components/ui'
import ApplicationForm from '../components/applications/ApplicationForm'
import { useApplication, useUpdateApplication } from '../hooks/useApplications'

export default function EditApplication() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: application, isLoading } = useApplication(id)
  const updateMutation = useUpdateApplication()

  if (isLoading) {
    return <div className="flex justify-center py-12"><Spinner className="h-8 w-8" /></div>
  }

  if (!application) {
    return <div className="text-center py-12 text-gray-500">Application not found</div>
  }

  const handleSubmit = async (data) => {
    await updateMutation.mutateAsync({ id, data })
    navigate('/applications')
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Application</h1>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <ApplicationForm initialData={application} onSubmit={handleSubmit} submitting={updateMutation.isPending} />
      </div>
    </div>
  )
}
