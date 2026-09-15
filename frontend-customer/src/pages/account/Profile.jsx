import { useState } from 'react'
import { Link } from 'react-router'
import { Pencil, Camera, Plus, Home, Briefcase } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import { accountApi } from '../../api/client.js'
import { mockAddresses, mockPaymentMethods } from '../../data/mockData.js'

export default function Profile() {
  const { user, updateUser } = useAuth()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name: user?.name || 'Sarah "Chic" Anderson', phone: user?.phone || '+63 917 123 4567', email: user?.email || 'sarah.anderson@example.com' })

  async function handleSave(e) {
    e.preventDefault()
    updateUser(form)
    accountApi.updateProfile(form).catch(() => {})
    setEditing(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-brand-ink">My Profile</h2>
        <button
          onClick={() => setEditing((e) => !e)}
          className="flex items-center gap-2 rounded-lg bg-brand-red px-4 py-2 text-sm font-bold text-white hover:bg-brand-red-dark"
        >
          <Pencil className="h-3.5 w-3.5" /> {editing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      <div className="rounded-2xl border border-brand-yellow/40 bg-white p-5">
        {editing ? (
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Full Name">
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
              </Field>
              <Field label="Phone Number">
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass} />
              </Field>
            </div>
            <Field label="Email Address">
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
            </Field>
            <button type="submit" className="rounded-lg bg-brand-red px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-red-dark">
              Save Changes
            </button>
          </form>
        ) : (
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
            <div className="relative">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-cream-dark text-2xl font-bold text-brand-ink/40">
                {form.name.charAt(0)}
              </span>
              <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-brand-yellow text-brand-red-deep">
                <Camera className="h-3 w-3" />
              </span>
            </div>
            <div className="grid flex-1 grid-cols-1 gap-3 text-sm sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase text-brand-ink/40">Full Name</p>
                <p className="font-semibold text-brand-ink">{form.name}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-brand-ink/40">Phone Number</p>
                <p className="font-semibold text-brand-ink">{form.phone}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-brand-ink/40">Email Address</p>
                <p className="font-semibold text-brand-ink">{form.email}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wide text-brand-ink/50">Addresses</h3>
            <Link to="/account/addresses" className="flex items-center gap-1 text-xs font-semibold text-brand-red hover:underline">
              <Plus className="h-3 w-3" /> Add New
            </Link>
          </div>
          <div className="space-y-2">
            {mockAddresses.map((a) => (
              <div key={a.id} className="flex items-start gap-3 rounded-xl border border-brand-cream-dark bg-white p-3">
                <Home className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                <div className="text-sm">
                  <p className="font-semibold text-brand-ink">{a.label}</p>
                  <p className="text-brand-ink/60">
                    {a.line}, {a.area}
                  </p>
                </div>
              </div>
            ))}
            <div className="flex items-center gap-3 rounded-xl border border-dashed border-brand-cream-dark bg-brand-cream/40 p-3 text-sm text-brand-ink/40">
              <Briefcase className="h-4 w-4 shrink-0" /> No address set for Office
            </div>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wide text-brand-ink/50">Payments</h3>
            <Link to="/account/payment-methods" className="flex items-center gap-1 text-xs font-semibold text-brand-red hover:underline">
              <Plus className="h-3 w-3" /> Add New
            </Link>
          </div>
          {mockPaymentMethods.map((pm) => (
            <div key={pm.id} className="rounded-xl bg-status-blue p-4 text-white">
              <p className="text-xs font-bold">{pm.type.toUpperCase()}</p>
              <p className="mt-4 text-sm tracking-widest">{pm.maskedNumber}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const inputClass = 'w-full rounded-lg border border-brand-cream-dark px-3 py-2.5 text-sm outline-none focus:border-brand-red'

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-brand-ink/60">{label}</label>
      {children}
    </div>
  )
}
