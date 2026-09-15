import { useState } from 'react'
import { Plus, Trash2, ShieldAlert, Info } from 'lucide-react'
import Topbar from '../components/layout/Topbar.jsx'
import { settingsApi } from '../api/client.js'
import { mockCustomers } from '../data/mockData.js'

const TABS = ['General', 'Account', 'Notifications', 'Payments & Delivery', 'Security & API', 'Staff']

const initialGeneral = {
  businessName: "Chick's Pops",
  tagline: 'Crispy • Fresh • Tasty',
  address: 'Zone 2, Urdaneta City, Pangasinan, Philippines',
  contactNumber: '+63 917 000 0000',
  email: 'hello@chickspops.com',
  openTime: '10:00',
  closeTime: '21:00',
}

const initialNotifications = {
  newOrderAlerts: true,
  lowStockAlerts: true,
  emailNotifications: true,
  smsNotifications: false,
}

const initialPayments = {
  cashOnDelivery: true,
  gcash: true,
  cardPayments: false,
  deliveryFee: 30,
  freeDeliveryOver: 500,
  vatRate: 12,
  estimatedDeliveryMinutes: 30,
}

const initialStaff = [
  { id: 1, name: 'Admin Administrator', email: 'admin@chickspops.com', role: 'Owner' },
  { id: 2, name: 'Riley Cruz', email: 'riley@chickspops.com', role: 'Order Manager' },
]

function Toggle({ checked, onChange, label, description }) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4 py-3">
      <span>
        <span className="block text-sm font-medium text-brand-ink">{label}</span>
        {description && <span className="block text-xs text-brand-ink/50">{description}</span>}
      </span>
      <span
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition ${
          checked ? 'bg-brand-red' : 'bg-brand-cream-dark'
        }`}
      >
        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
      </span>
    </label>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-1 block text-sm text-brand-ink/60">{label}</label>
      {children}
    </div>
  )
}

const inputClass = 'w-full rounded-lg border border-brand-cream-dark px-3 py-2.5 text-sm outline-none focus:border-brand-red'

export default function Settings(props) {
  const [tab, setTab] = useState('General')
  const [general, setGeneral] = useState(initialGeneral)
  const [notifications, setNotifications] = useState(initialNotifications)
  const [payments, setPayments] = useState(initialPayments)
  const [staff, setStaff] = useState(initialStaff)
  const [passwordForm, setPasswordForm] = useState({ current: '', next: '', confirm: '' })
  const [saveState, setSaveState] = useState('idle') // idle | saving | saved
  const [apiKeys, setApiKeys] = useState({ paymongoPublic: '', paymongoSecret: '' })
  const [inviteEmail, setInviteEmail] = useState('')

  function persist(section, payload) {
    setSaveState('saving')
    settingsApi
      .update({ section, ...payload })
      .catch(() => {})
      .finally(() => {
        setSaveState('saved')
        setTimeout(() => setSaveState('idle'), 1800)
      })
  }

  async function handlePasswordSubmit(e) {
    e.preventDefault()
    if (passwordForm.next !== passwordForm.confirm) return
    await settingsApi.updatePassword(passwordForm).catch(() => {})
    setPasswordForm({ current: '', next: '', confirm: '' })
    setSaveState('saved')
    setTimeout(() => setSaveState('idle'), 1800)
  }

  function inviteStaff(e) {
    e.preventDefault()
    if (!inviteEmail) return
    const newMember = { id: Date.now(), name: inviteEmail.split('@')[0], email: inviteEmail, role: 'Order Manager' }
    setStaff((s) => [...s, newMember])
    settingsApi.inviteStaff({ email: inviteEmail }).catch(() => {})
    setInviteEmail('')
  }

  function removeStaffMember(id) {
    setStaff((s) => s.filter((m) => m.id !== id))
    settingsApi.removeStaff(id).catch(() => {})
  }

  return (
    <>
      <Topbar title="Settings" subtitle="Manage your business, account, and security preferences" {...props} />
      <main className="flex-1 space-y-5 p-4 sm:p-6">
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                tab === t ? 'bg-brand-red text-white shadow' : 'bg-white text-brand-ink/70 hover:bg-brand-cream-dark'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {saveState === 'saved' && (
          <div className="rounded-lg bg-status-green-bg px-4 py-2.5 text-sm font-medium text-status-green-text">Saved successfully.</div>
        )}

        {tab === 'General' && (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              persist('general', general)
            }}
            className="max-w-2xl space-y-4 rounded-2xl bg-white p-6 shadow-sm"
          >
            <h2 className="font-bold text-brand-ink">Business Profile</h2>
            <Field label="Business name">
              <input className={inputClass} value={general.businessName} onChange={(e) => setGeneral({ ...general, businessName: e.target.value })} />
            </Field>
            <Field label="Tagline">
              <input className={inputClass} value={general.tagline} onChange={(e) => setGeneral({ ...general, tagline: e.target.value })} />
            </Field>
            <Field label="Business address">
              <input className={inputClass} value={general.address} onChange={(e) => setGeneral({ ...general, address: e.target.value })} />
            </Field>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Contact number">
                <input className={inputClass} value={general.contactNumber} onChange={(e) => setGeneral({ ...general, contactNumber: e.target.value })} />
              </Field>
              <Field label="Support email">
                <input type="email" className={inputClass} value={general.email} onChange={(e) => setGeneral({ ...general, email: e.target.value })} />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Opens at">
                <input type="time" className={inputClass} value={general.openTime} onChange={(e) => setGeneral({ ...general, openTime: e.target.value })} />
              </Field>
              <Field label="Closes at">
                <input type="time" className={inputClass} value={general.closeTime} onChange={(e) => setGeneral({ ...general, closeTime: e.target.value })} />
              </Field>
            </div>
            <Field label="Logo">
              <div className="flex items-center gap-3">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-yellow font-black text-brand-red-deep">CP</span>
                <button type="button" className="rounded-lg border border-brand-cream-dark px-3 py-2 text-sm font-medium text-brand-ink/70 hover:bg-brand-cream-dark">
                  Upload new logo
                </button>
              </div>
            </Field>
            <button type="submit" className="rounded-lg bg-brand-red px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-red-dark">
              Save Business Profile
            </button>
          </form>
        )}

        {tab === 'Account' && (
          <div className="max-w-2xl space-y-6">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-4 font-bold text-brand-ink">Admin Account</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Full name">
                  <input className={inputClass} defaultValue="Admin Administrator" />
                </Field>
                <Field label="Email">
                  <input type="email" className={inputClass} defaultValue="admin@chickspops.com" />
                </Field>
              </div>
              <button onClick={() => persist('account', {})} className="mt-4 rounded-lg bg-brand-red px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-red-dark">
                Save Changes
              </button>
            </div>

            <form onSubmit={handlePasswordSubmit} className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-4 font-bold text-brand-ink">Change Password</h2>
              <div className="space-y-4">
                <Field label="Current password">
                  <input
                    type="password"
                    required
                    className={inputClass}
                    value={passwordForm.current}
                    onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })}
                  />
                </Field>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="New password">
                    <input
                      type="password"
                      required
                      minLength={8}
                      className={inputClass}
                      value={passwordForm.next}
                      onChange={(e) => setPasswordForm({ ...passwordForm, next: e.target.value })}
                    />
                  </Field>
                  <Field label="Confirm new password">
                    <input
                      type="password"
                      required
                      minLength={8}
                      className={inputClass}
                      value={passwordForm.confirm}
                      onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })}
                    />
                  </Field>
                </div>
                {passwordForm.confirm && passwordForm.next !== passwordForm.confirm && (
                  <p className="text-xs text-status-red-text">Passwords don't match.</p>
                )}
              </div>
              <button type="submit" className="mt-4 rounded-lg bg-brand-red px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-red-dark">
                Update Password
              </button>
            </form>
          </div>
        )}

        {tab === 'Notifications' && (
          <div className="max-w-2xl divide-y divide-brand-cream-dark rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="pb-3 font-bold text-brand-ink">Notification Preferences</h2>
            <Toggle
              label="New order alerts"
              description="Get notified the moment a new order comes in"
              checked={notifications.newOrderAlerts}
              onChange={(v) => {
                const next = { ...notifications, newOrderAlerts: v }
                setNotifications(next)
                persist('notifications', next)
              }}
            />
            <Toggle
              label="Low stock alerts"
              description="Get notified when an inventory item drops below its threshold"
              checked={notifications.lowStockAlerts}
              onChange={(v) => {
                const next = { ...notifications, lowStockAlerts: v }
                setNotifications(next)
                persist('notifications', next)
              }}
            />
            <Toggle
              label="Email notifications"
              checked={notifications.emailNotifications}
              onChange={(v) => {
                const next = { ...notifications, emailNotifications: v }
                setNotifications(next)
                persist('notifications', next)
              }}
            />
            <Toggle
              label="SMS notifications"
              description="Standard carrier rates may apply"
              checked={notifications.smsNotifications}
              onChange={(v) => {
                const next = { ...notifications, smsNotifications: v }
                setNotifications(next)
                persist('notifications', next)
              }}
            />
          </div>
        )}

        {tab === 'Payments & Delivery' && (
          <div className="max-w-2xl space-y-6">
            <div className="divide-y divide-brand-cream-dark rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="pb-3 font-bold text-brand-ink">Accepted Payment Methods</h2>
              <Toggle
                label="Cash on Delivery"
                checked={payments.cashOnDelivery}
                onChange={(v) => {
                  const next = { ...payments, cashOnDelivery: v }
                  setPayments(next)
                  persist('payments', next)
                }}
              />
              <Toggle
                label="GCash"
                description="Processed through your connected payment gateway — see Security & API"
                checked={payments.gcash}
                onChange={(v) => {
                  const next = { ...payments, gcash: v }
                  setPayments(next)
                  persist('payments', next)
                }}
              />
              <Toggle
                label="Card payments"
                description="Visa / Mastercard via your payment gateway"
                checked={payments.cardPayments}
                onChange={(v) => {
                  const next = { ...payments, cardPayments: v }
                  setPayments(next)
                  persist('payments', next)
                }}
              />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                persist('payments', payments)
              }}
              className="space-y-4 rounded-2xl bg-white p-6 shadow-sm"
            >
              <h2 className="font-bold text-brand-ink">Delivery &amp; Pricing</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Delivery fee (₱)">
                  <input type="number" min="0" className={inputClass} value={payments.deliveryFee} onChange={(e) => setPayments({ ...payments, deliveryFee: e.target.value })} />
                </Field>
                <Field label="Free delivery over (₱)">
                  <input type="number" min="0" className={inputClass} value={payments.freeDeliveryOver} onChange={(e) => setPayments({ ...payments, freeDeliveryOver: e.target.value })} />
                </Field>
                <Field label="VAT / tax rate (%)">
                  <input type="number" min="0" max="100" className={inputClass} value={payments.vatRate} onChange={(e) => setPayments({ ...payments, vatRate: e.target.value })} />
                </Field>
                <Field label="Estimated delivery time (minutes)">
                  <input type="number" min="0" className={inputClass} value={payments.estimatedDeliveryMinutes} onChange={(e) => setPayments({ ...payments, estimatedDeliveryMinutes: e.target.value })} />
                </Field>
              </div>
              <button type="submit" className="rounded-lg bg-brand-red px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-red-dark">
                Save Delivery Settings
              </button>
            </form>
          </div>
        )}

        {tab === 'Security & API' && (
          <div className="max-w-2xl space-y-6">
            <div className="flex items-start gap-3 rounded-2xl bg-status-blue-bg p-4 text-sm text-status-blue-text">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              <p>
                For maximum security, set secret keys as environment variables on your server instead of through this
                screen (see <span className="font-semibold">SETUP_AND_SECURITY.md</span> in your project files). Keys
                saved here are encrypted at rest and are never shown again after saving — only replaced.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSaveState('saving')
                settingsApi
                  .updateApiKeys(apiKeys)
                  .catch(() => {})
                  .finally(() => {
                    setSaveState('saved')
                    setTimeout(() => setSaveState('idle'), 1800)
                  })
                setApiKeys({ paymongoPublic: apiKeys.paymongoPublic, paymongoSecret: '' })
              }}
              className="space-y-4 rounded-2xl bg-white p-6 shadow-sm"
            >
              <h2 className="font-bold text-brand-ink">Payment Gateway (PayMongo)</h2>
              <Field label="Public key">
                <input
                  className={inputClass}
                  placeholder="pk_live_..."
                  value={apiKeys.paymongoPublic}
                  onChange={(e) => setApiKeys({ ...apiKeys, paymongoPublic: e.target.value })}
                />
              </Field>
              <Field label="Secret key (write-only)">
                <input
                  type="password"
                  className={inputClass}
                  placeholder="Currently set • • • • • • • •  (enter a new value to rotate it)"
                  value={apiKeys.paymongoSecret}
                  onChange={(e) => setApiKeys({ ...apiKeys, paymongoSecret: e.target.value })}
                />
              </Field>
              <button type="submit" className="rounded-lg bg-brand-red px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-red-dark">
                Save Gateway Keys
              </button>
            </form>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-brand-red" />
                <h2 className="font-bold text-brand-ink">Active Sessions</h2>
              </div>
              <p className="text-sm text-brand-ink/60">You're signed in on this device. Signing out here won't affect other staff sessions.</p>
            </div>
          </div>
        )}

        {tab === 'Staff' && (
          <div className="max-w-2xl space-y-6">
            <form onSubmit={inviteStaff} className="flex flex-col gap-3 rounded-2xl bg-white p-6 shadow-sm sm:flex-row sm:items-end">
              <Field label="Invite staff by email">
                <input type="email" required className={inputClass} value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} placeholder="name@chickspops.com" />
              </Field>
              <button type="submit" className="flex items-center justify-center gap-2 rounded-lg bg-brand-red px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-red-dark">
                <Plus className="h-4 w-4" /> Invite
              </button>
            </form>

            <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-cream-dark text-xs uppercase tracking-wide text-brand-ink/40">
                    <th className="px-5 py-3">Name</th>
                    <th className="px-5 py-3">Email</th>
                    <th className="px-5 py-3">Role</th>
                    <th className="px-5 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-cream-dark">
                  {staff.map((m) => (
                    <tr key={m.id}>
                      <td className="px-5 py-3 font-medium text-brand-ink">{m.name}</td>
                      <td className="px-5 py-3 text-brand-ink/70">{m.email}</td>
                      <td className="px-5 py-3 text-brand-ink/70">{m.role}</td>
                      <td className="px-5 py-3 text-right">
                        {m.role !== 'Owner' && (
                          <button onClick={() => removeStaffMember(m.id)} className="text-brand-red hover:text-brand-red-dark" aria-label={`Remove ${m.name}`}>
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-brand-ink/40">
              {mockCustomers.length} registered customers use the storefront — staff accounts above are for admin panel access only.
            </p>
          </div>
        )}
      </main>
    </>
  )
}
