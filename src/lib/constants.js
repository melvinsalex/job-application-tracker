export const STATUSES = [
  { value: 'saved', label: 'Saved', color: 'bg-gray-100 text-gray-700' },
  { value: 'applied', label: 'Applied', color: 'bg-blue-100 text-blue-700' },
  { value: 'phone_screen', label: 'Phone Screen', color: 'bg-cyan-100 text-cyan-700' },
  { value: 'interview', label: 'Interview', color: 'bg-indigo-100 text-indigo-700' },
  { value: 'offer', label: 'Offer', color: 'bg-green-100 text-green-700' },
  { value: 'rejected', label: 'Rejected', color: 'bg-red-100 text-red-700' },
  { value: 'ghosted', label: 'Ghosted', color: 'bg-orange-100 text-orange-700' },
]

export const STATUS_MAP = Object.fromEntries(STATUSES.map(s => [s.value, s]))

export const LOCATION_TYPES = ['remote', 'onsite', 'hybrid']
