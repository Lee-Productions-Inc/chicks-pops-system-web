import { createContext, useContext, useState, useCallback } from 'react'
import { authApi } from '../api/client.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('cp_customer_user')
    return raw ? JSON.parse(raw) : null
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  function persistSession(token, userData) {
    localStorage.setItem('cp_customer_token', token)
    localStorage.setItem('cp_customer_user', JSON.stringify(userData))
    setUser(userData)
  }

  const register = useCallback(async (payload) => {
    setLoading(true)
    setError(null)
    try {
      // Expected response shape: { token, user: {...} }
      const { data } = await authApi.register(payload)
      persistSession(data.token, data.user)
      return { ok: true }
    } catch (err) {
      const message = err.response?.data?.message || 'Could not create your account. Please try again.'
      setError(message)
      return { ok: false, message }
    } finally {
      setLoading(false)
    }
  }, [])

  const login = useCallback(async (identifier, password) => {
    setLoading(true)
    setError(null)
    try {
      const { data } = await authApi.login({ identifier, password })
      persistSession(data.token, data.user)
      return { ok: true }
    } catch (err) {
      const message = err.response?.data?.message || 'Incorrect email/username or password.'
      setError(message)
      return { ok: false, message }
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      await authApi.logout()
    } catch {
      // Clear local state regardless — a failed network call shouldn't trap the user in a stale session.
    }
    localStorage.removeItem('cp_customer_token')
    localStorage.removeItem('cp_customer_user')
    setUser(null)
  }, [])

  const updateUser = useCallback((partial) => {
    setUser((prev) => {
      const next = { ...prev, ...partial }
      localStorage.setItem('cp_customer_user', JSON.stringify(next))
      return next
    })
  }, [])

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: Boolean(user), loading, error, register, login, logout, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
