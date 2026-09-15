import { useState } from 'react'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import Logo from '../components/common/Logo.jsx'

export default function Login() {
  const { login, loading, error } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    await login(email, password)
    // On success, AuthContext updates `user` and App.jsx's route guard
    // automatically redirects to /dashboard — no navigate() call needed here.
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-cream px-4">
      {/* Decorative checkered corners */}
      <div
        className="pointer-events-none absolute -left-10 -top-10 h-56 w-56 rotate-[10deg] opacity-90"
        style={{
          backgroundImage:
            'linear-gradient(45deg, var(--color-brand-red) 25%, transparent 25%), linear-gradient(-45deg, var(--color-brand-red) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--color-brand-red) 75%), linear-gradient(-45deg, transparent 75%, var(--color-brand-red) 75%)',
          backgroundSize: '28px 28px',
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-10 -right-10 h-56 w-56 rotate-[10deg] opacity-90"
        style={{
          backgroundImage:
            'linear-gradient(45deg, var(--color-brand-red) 25%, transparent 25%), linear-gradient(-45deg, var(--color-brand-red) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--color-brand-red) 75%), linear-gradient(-45deg, transparent 75%, var(--color-brand-red) 75%)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative z-10 grid w-full max-w-4xl items-center gap-10 md:grid-cols-2">
        <div className="hidden flex-col items-center text-center md:flex">
          <Logo size={128} />
          <h1 className="mt-4 text-2xl font-black tracking-tight text-brand-red">CHICK'S POPS</h1>
          <p className="text-sm font-medium text-brand-ink/60">Inventory &amp; Sales Management</p>
        </div>

        <div className="mx-auto w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl">
          <h2 className="text-2xl font-bold text-brand-ink">Welcome Back!</h2>
          <p className="mb-6 text-sm text-brand-ink/60">Sign in to your admin account.</p>

          {error && (
            <div className="mb-4 rounded-lg bg-status-red-bg px-3 py-2 text-sm text-status-red-text">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="flex items-center gap-2 rounded-lg border border-brand-cream-dark bg-brand-cream/40 px-3 py-2.5">
              <Mail className="h-4 w-4 text-brand-ink/40" />
              <input
                type="email"
                required
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent text-sm outline-none placeholder:text-brand-ink/40"
              />
            </label>

            <label className="flex items-center gap-2 rounded-lg border border-brand-cream-dark bg-brand-cream/40 px-3 py-2.5">
              <Lock className="h-4 w-4 text-brand-ink/40" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent text-sm outline-none placeholder:text-brand-ink/40"
              />
              <button type="button" onClick={() => setShowPassword((s) => !s)} aria-label="Toggle password visibility">
                {showPassword ? <EyeOff className="h-4 w-4 text-brand-ink/40" /> : <Eye className="h-4 w-4 text-brand-ink/40" />}
              </button>
            </label>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-brand-ink/70">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 accent-brand-red"
                />
                Remember me
              </label>
              <a href="#" className="font-medium text-brand-red hover:underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-brand-red py-3 text-sm font-bold text-white shadow-md transition hover:bg-brand-red-dark disabled:opacity-60"
            >
              {loading ? 'Signing in…' : 'Log In'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-brand-ink/60">
            Don't have an account?{' '}
            <a href="#" className="font-semibold text-brand-red hover:underline">
              Contact Owner
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
