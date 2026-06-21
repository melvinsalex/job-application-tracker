let applications = []

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export function setMockData(data) {
  applications = [...data]
}

export function getApplications() {
  return [...applications]
}

export function getApplicationById(id) {
  return applications.find(a => a.id === id)
}

export async function createApplication(data) {
  await delay(300)
  const app = {
    ...data,
    id: String(Date.now()),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  applications = [app, ...applications]
  return app
}

export async function updateApplication(id, data) {
  await delay(300)
  const idx = applications.findIndex(a => a.id === id)
  if (idx === -1) throw new Error('Application not found')
  applications[idx] = { ...applications[idx], ...data, updatedAt: new Date().toISOString() }
  return applications[idx]
}

export async function deleteApplication(id) {
  await delay(200)
  applications = applications.filter(a => a.id !== id)
}

export async function fetchApplications() {
  await delay(400)
  return [...applications]
}
