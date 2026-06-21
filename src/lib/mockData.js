const today = new Date()

function subDays(date, days) {
  const d = new Date(date)
  d.setDate(d.getDate() - days)
  return d
}

function randItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

const companies = [
  'Google', 'Meta', 'Amazon', 'Apple', 'Netflix', 'Spotify', 'Stripe',
  'Shopify', 'Notion', 'Figma', 'Linear', 'Vercel', 'Railway', 'Supabase',
  'Hashnode', 'Cal.com', 'Plausible', 'ConvertKit', 'Ghost', 'Polar'
]

const titles = [
  'Software Engineer', 'Frontend Engineer', 'Backend Engineer', 'Full Stack Engineer',
  'React Developer', 'Product Engineer', 'Staff Engineer', 'Senior Developer',
  'DevOps Engineer', 'Data Engineer', 'Mobile Engineer', 'Engineering Manager'
]

const locations = [
  'San Francisco, CA', 'New York, NY', 'Seattle, WA', 'Austin, TX',
  'Remote', 'London, UK', 'Berlin, Germany', 'Toronto, Canada'
]

const locationTypes = ['remote', 'onsite', 'hybrid']

const notes = [
  'Had a great chat with the recruiter',
  'Need to prepare for system design interview',
  'Completed coding challenge, waiting to hear back',
  'Phone screen went well, moving to next round',
  'Connected with hiring manager on LinkedIn',
  'Team seems amazing, really hoping for this one',
  'Used referral from former colleague',
  null, null, null
]

let idCounter = 1

function generateApplication(daysAgo) {
  const dateApplied = subDays(today, daysAgo)
  const statuses = daysAgo < 7
    ? ['saved', 'applied', 'phone_screen', 'rejected', 'ghosted']
    : ['applied', 'phone_screen', 'interview', 'rejected', 'offer', 'ghosted']

  const baseSalary = randBetween(80, 200)

  return {
    id: String(idCounter++),
    company: randItem(companies),
    jobTitle: randItem(titles),
    jobUrl: 'https://example.com/job/' + Math.random().toString(36).slice(2, 8),
    dateApplied: dateApplied.toISOString().slice(0, 10),
    status: randItem(statuses),
    salaryMin: baseSalary * 1000,
    salaryMax: (baseSalary + randBetween(10, 40)) * 1000,
    location: randItem(locations),
    locationType: randItem(locationTypes),
    notes: randItem(notes),
    coverLetter: Math.random() > 0.7 ? 'Custom cover letter written' : '',
    followUpDate: Math.random() > 0.8
      ? subDays(today, randBetween(-5, 10)).toISOString().slice(0, 10)
      : null,
    createdAt: dateApplied.toISOString(),
    updatedAt: dateApplied.toISOString(),
  }
}

const applications = Array.from({ length: 28 }, (_, i) => generateApplication(i))

export default applications
