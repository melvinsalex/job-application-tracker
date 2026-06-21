import { useState, useCallback } from 'react'
import { AuthContext } from './ctx'
import { login as apiLogin, signup as apiSignup } from '../api/auth'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('auth_user')
    return stored ? JSON.parse(stored) : null
  })

  const login = useCallback(async (email, password) => {
    const u = await apiLogin(email, password)
    setUser(u)
    localStorage.setItem('auth_user', JSON.stringify(u))
  }, [])

  const signup = useCallback(async (name, email, password) => {
    const u = await apiSignup(name, email, password)
    setUser(u)
    localStorage.setItem('auth_user', JSON.stringify(u))
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('auth_user')
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading: false, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
