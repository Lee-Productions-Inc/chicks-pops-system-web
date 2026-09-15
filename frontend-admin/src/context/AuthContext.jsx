import { createContext, useContext, useState, useCallback } from 'react'
import { authApi } from '../api/client.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('cp_admin_user')
    return raw ? JSON.parse(raw) : null
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const login = useCallback(async (email, password) => {
    setLoading(true)
    setError(null)
    try {
      // 🔧 Replace this block's shape only if your backend's /admin/login
      // response shape differs. Expected: { token, admin: {...} }
      const { data } = await authApi.login({ email, password })
      localStorage.setItem('cp_admin_token', data.token)
      localStorage.setItem('cp_admin_user', JSON.stringify(data.admin))
      setUser(data.admin)
      return { ok: true }
    } catch (err) {
      const message =
        err.response?.data?.message || 'Unable to sign in. Check your credentials and try again.'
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
      // Even if the network call fails, clear local state so the admin
      // isn't stuck "logged in" on a dead token.
    }
    localStorage.removeItem('cp_admin_token')
    localStorage.removeItem('cp_admin_user')
    setUser(null)
  }, [])

  const value = {
    user,
    isAuthenticated: Boolean(user),
    loading,
    error,
    login,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
