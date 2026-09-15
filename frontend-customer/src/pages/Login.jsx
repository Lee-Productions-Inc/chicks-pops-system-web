import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router'
import { User, Lock, Eye, EyeOff } from 'lucide-react'
import Logo from '../components/common/Logo.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { login, loading, error } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    const result = await login(identifier, password)
    if (result.ok) navigate(location.state?.from || '/menu')
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-sm flex-col justify-center px-4 py-10 sm:px-6">
      <div className="flex flex-col items-center text-center">
        <Logo size={88} />
        <h1 className="mt-4 text-2xl font-black text-brand-red">CHICK'S POPS</h1>
        <p className="text-xs font-semibold tracking-wide text-brand-ink/50">CRISPY • FRESH • TASTY</p>
        <h2 className="mt-5 text-lg font-bold text-brand-ink">Welcome Back!</h2>
      </div>

      {error && <div className="mt-4 rounded-lg bg-status-red-bg px-3 py-2 text-center text-sm text-status-red-text">{error}</div>}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="mb-1 block text-xs font-medium text-brand-ink/60">Email or Username</label>
          <div className="flex items-center gap-2 rounded-lg border border-brand-cream-dark bg-brand-cream/40 px-3 py-2.5">
            <User className="h-4 w-4 text-brand-ink/40" />
            <input
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="Enter your chicken handle"
              className="w-full bg-transparent text-sm outline-none placeholder:text-brand-ink/30"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-brand-ink/60">Password</label>
          <div className="flex items-center gap-2 rounded-lg border border-brand-cream-dark bg-brand-cream/40 px-3 py-2.5">
            <Lock className="h-4 w-4 text-brand-ink/40" />
            <input
              required
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent text-sm outline-none"
            />
            <button type="button" onClick={() => setShowPassword((s) => !s)} aria-label="Toggle password visibility">
              {showPassword ? <EyeOff className="h-4 w-4 text-brand-ink/40" /> : <Eye className="h-4 w-4 text-brand-ink/40" />}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-brand-ink/70">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="h-4 w-4 accent-brand-red" />
            Remember Me
          </label>
          <a href="#" className="font-medium text-brand-red hover:underline">
            Forgot Password?
          </a>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-brand-red py-3 text-sm font-bold text-white shadow-md transition hover:bg-brand-red-dark disabled:opacity-60"
        >
          {loading ? 'Signing in…' : 'SIGN IN'}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-brand-ink/40">
        <span className="h-px flex-1 bg-brand-cream-dark" />
        QUICK LOGIN
        <span className="h-px flex-1 bg-brand-cream-dark" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button type="button" className="rounded-lg border border-brand-cream-dark py-2.5 text-sm font-semibold text-brand-ink/70 hover:bg-brand-cream">
          Google
        </button>
        <button type="button" className="rounded-lg border border-brand-cream-dark py-2.5 text-sm font-semibold text-brand-ink/70 hover:bg-brand-cream">
          Facebook
        </button>
      </div>

      <p className="mt-6 text-center text-sm text-brand-ink/60">
        Don't have an account?{' '}
        <Link to="/register" className="font-semibold text-brand-red hover:underline">
          Register Now
        </Link>
      </p>
    </div>
  )
}
