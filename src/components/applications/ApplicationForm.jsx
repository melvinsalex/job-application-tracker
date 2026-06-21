import { useState } from 'react'
import { Button, Input, Select } from '../ui'
import { STATUSES, LOCATION_TYPES } from '../../lib/constants'

function initForm(initialData) {
  if (!initialData) return null
  return {
    company: initialData.company || '',
    jobTitle: initialData.jobTitle || '',
    jobUrl: initialData.jobUrl || '',
    dateApplied: initialData.dateApplied || '',
    status: initialData.status || 'saved',
    salaryMin: initialData.salaryMin ? String(initialData.salaryMin) : '',
    salaryMax: initialData.salaryMax ? String(initialData.salaryMax) : '',
    location: initialData.location || '',
    locationType: initialData.locationType || 'remote',
    notes: initialData.notes || '',
    coverLetter: initialData.coverLetter || '',
    followUpDate: initialData.followUpDate || '',
  }
}

export default function ApplicationForm({ initialData, onSubmit, submitting }) {
  const [form, setForm] = useState(() => initForm(initialData) || {
    company: '', jobTitle: '', jobUrl: '', dateApplied: new Date().toISOString().slice(0, 10),
    status: 'saved', salaryMin: '', salaryMax: '', location: '', locationType: 'remote',
    notes: '', coverLetter: '', followUpDate: '',
  })
  const [errors, setErrors] = useState({})

  const update = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const validate = () => {
    const errs = {}
    if (!form.company.trim()) errs.company = 'Company is required'
    if (!form.jobTitle.trim()) errs.jobTitle = 'Job title is required'
    if (!form.dateApplied) errs.dateApplied = 'Date is required'
    if (!form.location.trim()) errs.location = 'Location is required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const data = {
      ...form,
      salaryMin: form.salaryMin ? Number(form.salaryMin) : null,
      salaryMax: form.salaryMax ? Number(form.salaryMax) : null,
      followUpDate: form.followUpDate || null,
    }
    onSubmit(data)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Company *" value={form.company} onChange={update('company')} error={errors.company} placeholder="Acme Inc." />
        <Input label="Job Title *" value={form.jobTitle} onChange={update('jobTitle')} error={errors.jobTitle} placeholder="Software Engineer" />
        <Input label="Job URL" type="url" value={form.jobUrl} onChange={update('jobUrl')} placeholder="https://..." />
        <Input label="Date Applied *" type="date" value={form.dateApplied} onChange={update('dateApplied')} error={errors.dateApplied} />
        <Select label="Status" value={form.status} onChange={update('status')} options={STATUSES.map(s => ({ value: s.value, label: s.label }))} />
        <Input label="Location *" value={form.location} onChange={update('location')} error={errors.location} placeholder="San Francisco, CA" />
        <Select label="Location Type" value={form.locationType} onChange={update('locationType')} options={LOCATION_TYPES.map(t => ({ value: t, label: t.charAt(0).toUpperCase() + t.slice(1) }))} />
        <Input label="Follow-up Date" type="date" value={form.followUpDate} onChange={update('followUpDate')} />
        <Input label="Salary Min" type="number" value={form.salaryMin} onChange={update('salaryMin')} placeholder="80000" />
        <Input label="Salary Max" type="number" value={form.salaryMax} onChange={update('salaryMax')} placeholder="120000" />
      </div>
      <div className="space-y-1">
        <label className="block text-sm font-medium text-gray-700">Notes</label>
        <textarea
          value={form.notes} onChange={update('notes')}
          rows={3}
          className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          placeholder="Any notes about this application..."
        />
      </div>
      <div className="space-y-1">
        <label className="block text-sm font-medium text-gray-700">Cover Letter</label>
        <textarea
          value={form.coverLetter} onChange={update('coverLetter')}
          rows={3}
          className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          placeholder="Paste cover letter content or notes..."
        />
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <Button type="submit" disabled={submitting}>
          {initialData ? 'Update Application' : 'Add Application'}
        </Button>
      </div>
    </form>
  )
}
