import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { Card } from '../ui'
import { STATUSES } from '../../lib/constants'

const COLORS = ['#9ca3af', '#3b82f6', '#06b6d4', '#6366f1', '#22c55e', '#ef4444', '#f97316']

export default function StatusBreakdownChart({ applications }) {
  const counts = STATUSES.map(s => ({
    name: s.label,
    value: applications.filter(a => a.status === s.value).length,
  })).filter(d => d.value > 0)

  if (counts.length === 0) return null

  return (
    <Card className="p-5">
      <h3 className="text-sm font-medium text-gray-500 mb-4">Status Breakdown</h3>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie data={counts} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="value">
            {counts.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  )
}
