import { useNavigate } from 'react-router-dom'
import ApplicationForm from '../components/applications/ApplicationForm'
import { useCreateApplication } from '../hooks/useApplications'

export default function AddApplication() {
  const navigate = useNavigate()
  const createMutation = useCreateApplication()

  const handleSubmit = async (data) => {
    await createMutation.mutateAsync(data)
    navigate('/applications')
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Add Application</h1>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <ApplicationForm onSubmit={handleSubmit} submitting={createMutation.isPending} />
      </div>
    </div>
  )
}
