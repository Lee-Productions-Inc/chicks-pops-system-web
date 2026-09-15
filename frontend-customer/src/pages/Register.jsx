import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { User, Mail, Phone, Lock } from 'lucide-react'
import Logo from '../components/common/Logo.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Register() {
  const { register, loading, error } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' })
  const [agreed, setAgreed] = useState(false)
  const [localError, setLocalError] = useState('')

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLocalError('')
    if (form.password !== form.confirmPassword) {
      setLocalError("Passwords don't match.")
      return
    }
    if (!agreed) {
      setLocalError('Please agree to the Terms and Conditions and Privacy Policy to continue.')
      return
    }
    const result = await register(form)
    if (result.ok) navigate('/menu')
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-md flex-col justify-center px-4 py-10 sm:px-6">
      <div className="flex flex-col items-center text-center">
        <Logo size={72} />
        <h1 className="mt-4 text-2xl font-black text-brand-red">JOIN THE FLOCK</h1>
        <p className="text-xs font-semibold tracking-wide text-brand-ink/50">REGISTER FOR EXCLUSIVE TREATS</p>
        <h2 className="mt-4 text-lg font-bold text-brand-ink">Create Account</h2>
      </div>

      {(error || localError) && (
        <div className="mt-4 rounded-lg bg-status-red-bg px-3 py-2 text-center text-sm text-status-red-text">
          {localError || error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <Field icon={User} label="Full Name">
          <input required placeholder="John Doe" value={form.name} onChange={(e) => update('name', e.target.value)} className={fieldInput} />
        </Field>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field icon={Mail} label="Email Address">
            <input required type="email" placeholder="hello@chicken.com" value={form.email} onChange={(e) => update('email', e.target.value)} className={fieldInput} />
          </Field>
          <Field icon={Phone} label="Phone Number">
            <input required placeholder="+63 917 000 0000" value={form.phone} onChange={(e) => update('phone', e.target.value)} className={fieldInput} />
          </Field>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field icon={Lock} label="Password">
            <input required minLength={8} type="password" value={form.password} onChange={(e) => update('password', e.target.value)} className={fieldInput} />
          </Field>
          <Field icon={Lock} label="Confirm Password">
            <input required minLength={8} type="password" value={form.confirmPassword} onChange={(e) => update('confirmPassword', e.target.value)} className={fieldInput} />
          </Field>
        </div>

        <label className="flex items-start gap-2 text-xs text-brand-ink/60">
          <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 h-4 w-4 accent-brand-red" />
          <span>
            I agree to the{' '}
            <Link to="/legal/terms" className="font-semibold text-brand-red hover:underline">
              Terms and Conditions
            </Link>{' '}
            and{' '}
            <Link to="/legal/privacy" className="font-semibold text-brand-red hover:underline">
              Privacy Policy
            </Link>
          </span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-brand-red py-3 text-sm font-bold text-white shadow-md transition hover:bg-brand-red-dark disabled:opacity-60"
        >
          {loading ? 'Creating account…' : 'CREATE ACCOUNT'}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-brand-ink/40">
        <span className="h-px flex-1 bg-brand-cream-dark" />
        or join with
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
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-brand-red hover:underline">
          Sign In
        </Link>
      </p>
    </div>
  )
}

const fieldInput = 'w-full bg-transparent text-sm outline-none placeholder:text-brand-ink/30'

function Field({ icon: Icon, label, children }) {
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-brand-ink/60">{label}</label>
      <div className="flex items-center gap-2 rounded-lg border border-brand-cream-dark bg-brand-cream/40 px-3 py-2.5">
        <Icon className="h-4 w-4 text-brand-ink/40" />
        {children}
      </div>
    </div>
  )
}
