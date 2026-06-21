import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchApplications, getApplicationById, createApplication, updateApplication, deleteApplication } from '../api/client'
import { setMockData } from '../api/client'
import mockData from '../lib/mockData'

setMockData(mockData)

export function useApplications(filters = {}) {
  return useQuery({
    queryKey: ['applications', filters],
    queryFn: async () => {
      let apps = await fetchApplications()
      if (filters.status) apps = apps.filter(a => a.status === filters.status)
      if (filters.locationType) apps = apps.filter(a => a.locationType === filters.locationType)
      if (filters.search) {
        const q = filters.search.toLowerCase()
        apps = apps.filter(a =>
          a.company.toLowerCase().includes(q) ||
          a.jobTitle.toLowerCase().includes(q)
        )
      }
      if (filters.sortBy === 'company') {
        apps.sort((a, b) => a.company.localeCompare(b.company))
      } else if (filters.sortBy === 'salary') {
        apps.sort((a, b) => (b.salaryMin || 0) - (a.salaryMin || 0))
      } else {
        apps.sort((a, b) => new Date(b.dateApplied) - new Date(a.dateApplied))
      }
      return apps
    },
  })
}

export function useApplication(id) {
  return useQuery({
    queryKey: ['application', id],
    queryFn: () => getApplicationById(id),
    enabled: !!id,
  })
}

export function useCreateApplication() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createApplication,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['applications'] }),
  })
}

export function useUpdateApplication() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => updateApplication(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['applications'] })
      qc.invalidateQueries({ queryKey: ['application'] })
    },
  })
}

export function useDeleteApplication() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteApplication,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['applications'] }),
  })
}
