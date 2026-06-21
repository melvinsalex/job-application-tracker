import { HiBriefcase, HiPhone, HiDocumentText, HiXCircle } from 'react-icons/hi'
import { useApplications } from '../hooks/useApplications'
import { Spinner, Card } from '../components/ui'
import StatsCard from '../components/dashboard/StatsCard'
import StatusBreakdownChart from '../components/dashboard/StatusBreakdownChart'
import ApplicationsTimelineChart from '../components/dashboard/ApplicationsTimelineChart'
import OverdueFollowups from '../components/dashboard/OverdueFollowups'

export default function Dashboard() {
  const { data: applications, isLoading } = useApplications()

  if (isLoading) {
    return <div className="flex justify-center py-12"><Spinner className="h-8 w-8" /></div>
  }

  const apps = applications || []
  const totalApps = apps.length
  const interviews = apps.filter(a => a.status === 'interview').length
  const offers = apps.filter(a => a.status === 'offer').length
  const rejected = apps.filter(a => a.status === 'rejected').length

  const interviewRate = totalApps > 0 ? Math.round((interviews / totalApps) * 100) : 0
  const offerRate = totalApps > 0 ? Math.round((offers / totalApps) * 100) : 0

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard label="Total Applications" value={totalApps} icon={HiBriefcase} color="indigo" />
        <StatsCard label="Interviews" value={interviews} icon={HiPhone} color="blue" />
        <StatsCard label="Offers" value={offers} icon={HiDocumentText} color="green" />
        <StatsCard label="Rejected" value={rejected} icon={HiXCircle} color="red" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <Card className="p-5">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Conversion Rate</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Applied → Interview</span>
                <span className="font-medium text-gray-900">{interviewRate}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${interviewRate}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Applied → Offer</span>
                <span className="font-medium text-gray-900">{offerRate}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: `${offerRate}%` }} />
              </div>
            </div>
          </div>
        </Card>
        <OverdueFollowups applications={apps} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <StatusBreakdownChart applications={apps} />
        <ApplicationsTimelineChart applications={apps} />
      </div>
    </div>
  )
}
