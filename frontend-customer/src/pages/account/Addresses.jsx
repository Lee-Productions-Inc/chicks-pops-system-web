import { useState } from 'react'
import { Plus, Pencil, Trash2, Home, Briefcase, MapPin } from 'lucide-react'
import { addressesApi } from '../../api/client.js'
import { mockAddresses } from '../../data/mockData.js'

const ICONS = { Home, Office: Briefcase }

export default function Addresses() {
  const [addresses, setAddresses] = useState(mockAddresses)
  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({ label: 'Home', line: '', area: '' })

  function openAdd() {
    setEditingId(null)
    setForm({ label: 'Home', line: '', area: '' })
    setFormOpen(true)
  }

  function openEdit(address) {
    setEditingId(address.id)
    setForm({ label: address.label, line: address.line, area: address.area })
    setFormOpen(true)
  }

  function handleSave(e) {
    e.preventDefault()
    if (editingId) {
      setAddresses((list) => list.map((a) => (a.id === editingId ? { ...a, ...form } : a)))
      addressesApi.update(editingId, form).catch(() => {})
    } else {
      const newAddress = { ...form, id: Date.now(), isDefault: addresses.length === 0 }
      setAddresses((list) => [...list, newAddress])
      addressesApi.create(form).catch(() => {})
    }
    setFormOpen(false)
  }

  function handleDelete(id) {
    setAddresses((list) => list.filter((a) => a.id !== id))
    addressesApi.remove(id).catch(() => {})
  }

  function setDefault(id) {
    setAddresses((list) => list.map((a) => ({ ...a, isDefault: a.id === id })))
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-brand-ink">Addresses</h2>
        <button onClick={openAdd} className="flex items-center gap-2 rounded-lg bg-brand-red px-4 py-2 text-sm font-bold text-white hover:bg-brand-red-dark">
          <Plus className="h-3.5 w-3.5" /> Add New
        </button>
      </div>

      {formOpen && (
        <form onSubmit={handleSave} className="space-y-4 rounded-2xl border border-brand-cream-dark bg-white p-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs text-brand-ink/60">Label</label>
              <select value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} className={inputClass}>
                <option>Home</option>
                <option>Office</option>
                <option>Other</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs text-brand-ink/60">Street address</label>
              <input required value={form.line} onChange={(e) => setForm({ ...form, line: e.target.value })} className={inputClass} placeholder="245 Crispy Lane, Apartment 4B" />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs text-brand-ink/60">City / Area / ZIP</label>
            <input required value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} className={inputClass} placeholder="Golden Batter Heights, CP 12345" />
          </div>
          <div className="flex gap-3">
            <button type="submit" className="rounded-lg bg-brand-red px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-red-dark">
              Save Address
            </button>
            <button type="button" onClick={() => setFormOpen(false)} className="rounded-lg px-5 py-2.5 text-sm font-semibold text-brand-ink/60 hover:bg-brand-cream">
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {addresses.map((a) => {
          const Icon = ICONS[a.label] || MapPin
          return (
            <div key={a.id} className="flex items-start gap-3 rounded-2xl border border-brand-cream-dark bg-white p-4">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold text-brand-ink">{a.label}</p>
                  {a.isDefault && <span className="rounded-full bg-status-green-bg px-2 py-0.5 text-[10px] font-bold text-status-green-text">DEFAULT</span>}
                </div>
                <p className="text-sm text-brand-ink/60">
                  {a.line}, {a.area}
                </p>
                {!a.isDefault && (
                  <button onClick={() => setDefault(a.id)} className="mt-1 text-xs font-semibold text-brand-red hover:underline">
                    Set as default
                  </button>
                )}
              </div>
              <button onClick={() => openEdit(a)} aria-label={`Edit ${a.label}`} className="text-brand-ink/40 hover:text-brand-ink">
                <Pencil className="h-4 w-4" />
              </button>
              <button onClick={() => handleDelete(a.id)} aria-label={`Delete ${a.label}`} className="text-brand-ink/40 hover:text-brand-red">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          )
        })}
        {addresses.length === 0 && <p className="py-8 text-center text-sm text-brand-ink/40">No saved addresses yet.</p>}
      </div>
    </div>
  )
}

const inputClass = 'w-full rounded-lg border border-brand-cream-dark px-3 py-2.5 text-sm outline-none focus:border-brand-red'
