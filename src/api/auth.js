const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

let users = [
  { id: '1', name: 'Demo User', email: 'demo@test.com', password: 'password123' },
]

export async function login(email, password) {
  await delay(400)
  const user = users.find(u => u.email === email && u.password === password)
  if (!user) throw new Error('Invalid email or password')
  return { id: user.id, name: user.name, email: user.email }
}

export async function signup(name, email, password) {
  await delay(400)
  if (users.find(u => u.email === email)) throw new Error('Email already registered')
  const user = { id: String(Date.now()), name, email, password }
  users.push(user)
  return { id: user.id, name: user.name, email: user.email }
}
