import { useState } from 'react'
import { Download, Trash2, AlertTriangle } from 'lucide-react'
import { accountApi } from '../../api/client.js'
import { useAuth } from '../../context/AuthContext.jsx'

function Toggle({ checked, onChange, label, description }) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4 py-3">
      <span>
        <span className="block text-sm font-medium text-brand-ink">{label}</span>
        {description && <span className="block text-xs text-brand-ink/50">{description}</span>}
      </span>
      <span onClick={() => onChange(!checked)} className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition ${checked ? 'bg-brand-red' : 'bg-brand-cream-dark'}`}>
        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
      </span>
    </label>
  )
}

export default function AccountSettings() {
  const { logout } = useAuth()
  const [notifs, setNotifs] = useState({ orderUpdates: true, promos: true, sms: false })
  const [passwordForm, setPasswordForm] = useState({ current: '', next: '', confirm: '' })
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)

  function updateNotif(key, value) {
    const next = { ...notifs, [key]: value }
    setNotifs(next)
    accountApi.updateNotificationPrefs(next).catch(() => {})
  }

  async function handlePasswordSubmit(e) {
    e.preventDefault()
    if (passwordForm.next !== passwordForm.confirm) return
    await accountApi.updatePassword(passwordForm).catch(() => {})
    setPasswordForm({ current: '', next: '', confirm: '' })
  }

  async function handleDeleteAccount() {
    setDeleting(true)
    try {
      await accountApi.deleteAccount()
    } catch {
      // demo fallback — still log out locally
    } finally {
      setDeleting(false)
      logout()
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-black text-brand-ink">Settings</h2>

      <div className="divide-y divide-brand-cream-dark rounded-2xl border border-brand-cream-dark bg-white p-5">
        <h3 className="pb-2 font-bold text-brand-ink">Notifications</h3>
        <Toggle label="Order updates" description="Preparing, out for delivery, delivered" checked={notifs.orderUpdates} onChange={(v) => updateNotif('orderUpdates', v)} />
        <Toggle label="Promos & offers" description="New flavors, discounts, exclusive drops" checked={notifs.promos} onChange={(v) => updateNotif('promos', v)} />
        <Toggle label="SMS notifications" checked={notifs.sms} onChange={(v) => updateNotif('sms', v)} />
      </div>

      <form onSubmit={handlePasswordSubmit} className="rounded-2xl border border-brand-cream-dark bg-white p-5">
        <h3 className="mb-4 font-bold text-brand-ink">Change Password</h3>
        <div className="space-y-4">
          <input
            required
            type="password"
            placeholder="Current password"
            value={passwordForm.current}
            onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })}
            className={inputClass}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              required
              minLength={8}
              type="password"
              placeholder="New password"
              value={passwordForm.next}
              onChange={(e) => setPasswordForm({ ...passwordForm, next: e.target.value })}
              className={inputClass}
            />
            <input
              required
              minLength={8}
              type="password"
              placeholder="Confirm new password"
              value={passwordForm.confirm}
              onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>
        <button type="submit" className="mt-4 rounded-lg bg-brand-red px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-red-dark">
          Update Password
        </button>
      </form>

      <div className="rounded-2xl border border-brand-cream-dark bg-white p-5">
        <h3 className="mb-1 font-bold text-brand-ink">Your Data</h3>
        <p className="mb-4 text-sm text-brand-ink/60">
          Under the Data Privacy Act, you can request a copy of your data or ask us to delete it. See our{' '}
          <a href="/legal/privacy" className="font-semibold text-brand-red hover:underline">
            Privacy Policy
          </a>{' '}
          for details.
        </p>
        <button className="flex items-center gap-2 rounded-lg border border-brand-cream-dark px-4 py-2.5 text-sm font-semibold text-brand-ink/70 hover:bg-brand-cream">
          <Download className="h-4 w-4" /> Download my data
        </button>
      </div>

      <div className="rounded-2xl border border-status-red-text/20 bg-status-red-bg/40 p-5">
        <div className="mb-2 flex items-center gap-2 text-status-red-text">
          <AlertTriangle className="h-4 w-4" />
          <h3 className="font-bold">Danger Zone</h3>
        </div>
        <p className="mb-4 text-sm text-status-red-text/80">
          Deleting your account permanently removes your profile, saved addresses, and payment methods. Your past order
          records may be retained where required for tax and accounting purposes, as described in our Privacy Policy.
        </p>
        {!confirmDelete ? (
          <button
            onClick={() => setConfirmDelete(true)}
            className="flex items-center gap-2 rounded-lg bg-status-red-text px-4 py-2.5 text-sm font-bold text-white hover:opacity-90"
          >
            <Trash2 className="h-4 w-4" /> Delete My Account
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm font-semibold text-status-red-text">Are you sure? This can't be undone.</p>
            <button
              onClick={handleDeleteAccount}
              disabled={deleting}
              className="rounded-lg bg-status-red-text px-4 py-2 text-sm font-bold text-white hover:opacity-90 disabled:opacity-60"
            >
              {deleting ? 'Deleting…' : 'Yes, delete it'}
            </button>
            <button onClick={() => setConfirmDelete(false)} className="rounded-lg px-4 py-2 text-sm font-semibold text-brand-ink/60 hover:bg-white">
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

const inputClass = 'w-full rounded-lg border border-brand-cream-dark px-3 py-2.5 text-sm outline-none focus:border-brand-red'
