import { STATUS_MAP } from '../../lib/constants'
import { Badge } from '../ui'

export default function StatusBadge({ status }) {
  const s = STATUS_MAP[status]
  if (!s) return null
  return <Badge className={s.color}>{s.label}</Badge>
}
