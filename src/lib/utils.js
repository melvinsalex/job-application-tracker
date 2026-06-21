export function formatDate(dateString) {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  })
}

export function isOverdue(dateString) {
  if (!dateString) return false
  return new Date(dateString) < new Date()
}

export function daysUntil(dateString) {
  if (!dateString) return null
  const diff = new Date(dateString) - new Date()
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}
