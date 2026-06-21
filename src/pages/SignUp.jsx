import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { HiBriefcase } from 'react-icons/hi'
import { Button, Input, Spinner } from '../components/ui'
import { useAuth } from '../hooks/useAuth'

export default function SignUp() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { signup } = useAuth()
  const navigate = useNavigate()

  const update = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setError('All fields are required'); return
    }
    if (form.password !== form.confirmPassword) { setError('Passwords do not match'); return }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return }
    setSubmitting(true)
    try {
      await signup(form.name, form.email, form.password)
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <HiBriefcase className="h-10 w-10 text-indigo-600 mx-auto" />
          <h1 className="text-2xl font-bold text-gray-900 mt-2">Create account</h1>
          <p className="text-sm text-gray-500">Track your job applications</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
          {error && <div className="bg-red-50 text-red-600 text-sm rounded-lg p-3">{error}</div>}
          <Input label="Name" value={form.name} onChange={update('name')} placeholder="Your name" />
          <Input label="Email" type="email" value={form.email} onChange={update('email')} placeholder="you@example.com" />
          <Input label="Password" type="password" value={form.password} onChange={update('password')} placeholder="At least 6 characters" />
          <Input label="Confirm Password" type="password" value={form.confirmPassword} onChange={update('confirmPassword')} placeholder="Repeat password" />
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? <Spinner className="h-4 w-4" /> : 'Create account'}
          </Button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account? <Link to="/login" className="text-indigo-600 hover:text-indigo-500 font-medium">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
