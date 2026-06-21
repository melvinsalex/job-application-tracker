import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { Button, Input, Card } from '../components/ui'

export default function Profile() {
  const { user } = useAuth()
  const [name, setName] = useState(user?.name || '')
  const [email] = useState(user?.email || '')
  const [saved, setSaved] = useState(false)

  const handleSave = (e) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Profile</h1>
      <Card className="p-6">
        <form onSubmit={handleSave} className="space-y-4">
          <Input label="Name" value={name} onChange={e => setName(e.target.value)} />
          <Input label="Email" value={email} disabled />
          <div className="flex items-center gap-3">
            <Button type="submit">Save changes</Button>
            {saved && <span className="text-sm text-green-600 font-medium">Saved!</span>}
          </div>
        </form>
      </Card>
    </div>
  )
}
