import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import Topbar from '../components/layout/Topbar.jsx'
import StatusBadge from '../components/common/StatusBadge.jsx'
import Modal from '../components/common/Modal.jsx'
import { inventoryApi } from '../api/client.js'
import { mockInventory } from '../data/mockData.js'

const UNITS = ['kg', 'g', 'l', 'ml', 'pcs', 'pack']
const CATEGORIES = ['Staple Food', 'Meat', 'Vegetables', 'Condiments', 'Packaging', 'Beverages']

function statusForStock(stock) {
  if (stock <= 0) return 'No stock'
  if (stock <= 15) return 'Low stock'
  return 'In stock'
}

const EMPTY_FORM = { name: '', category: CATEGORIES[0], stock: '', unit: UNITS[0] }

export default function Inventory(props) {
  const [items, setItems] = useState(mockInventory)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [deleteTarget, setDeleteTarget] = useState(null)

  useEffect(() => {
    inventoryApi
      .list()
      .then((res) => setItems(res.data))
      .catch(() => {})
  }, [])

  function openAdd() {
    setEditingId(null)
    setForm(EMPTY_FORM)
    setModalOpen(true)
  }

  function openEdit(item) {
    setEditingId(item.id)
    setForm({ name: item.name, category: item.category, stock: item.stock, unit: item.unit })
    setModalOpen(true)
  }

  async function handleSave(e) {
    e.preventDefault()
    const stock = Number(form.stock)
    const payload = { ...form, stock, status: statusForStock(stock) }

    if (editingId) {
      setItems((list) => list.map((i) => (i.id === editingId ? { ...i, ...payload } : i)))
      inventoryApi.update(editingId, payload).catch(() => {})
    } else {
      const tempItem = { ...payload, id: Date.now() }
      setItems((list) => [...list, tempItem])
      inventoryApi.create(payload).catch(() => {})
    }
    setModalOpen(false)
  }

  function confirmDelete() {
    setItems((list) => list.filter((i) => i.id !== deleteTarget.id))
    inventoryApi.remove(deleteTarget.id).catch(() => {})
    setDeleteTarget(null)
  }

  return (
    <>
      <Topbar title="Inventory Management" {...props} />
      <main className="flex-1 space-y-4 p-4 sm:p-6">
        <div className="flex justify-end">
          <button
            onClick={openAdd}
            className="flex items-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-bold text-white shadow hover:bg-brand-red-dark"
          >
            <Plus className="h-4 w-4" /> Add Item
          </button>
        </div>

        <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-brand-cream-dark text-xs uppercase tracking-wide text-brand-ink/40">
                <th className="px-5 py-3">Item Name</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Stock</th>
                <th className="px-5 py-3">Unit</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-cream-dark">
              {items.map((i) => (
                <tr key={i.id}>
                  <td className="px-5 py-3.5 font-medium text-brand-ink">{i.name}</td>
                  <td className="px-5 py-3.5 text-brand-ink/70">{i.category}</td>
                  <td className="px-5 py-3.5 text-brand-ink/70">{i.stock}</td>
                  <td className="px-5 py-3.5 text-brand-ink/70">{i.unit}</td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={i.status} />
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <button onClick={() => openEdit(i)} aria-label={`Edit ${i.name}`} className="text-brand-ink/50 hover:text-brand-ink">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button onClick={() => setDeleteTarget(i)} aria-label={`Delete ${i.name}`} className="text-brand-red hover:text-brand-red-dark">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit Item' : 'Add Item'}>
        <form onSubmit={handleSave} className="space-y-4 text-sm">
          <div>
            <label className="mb-1 block text-brand-ink/60">Item Name</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-lg border border-brand-cream-dark px-3 py-2 outline-none focus:border-brand-red"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-brand-ink/60">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-lg border border-brand-cream-dark px-3 py-2 outline-none focus:border-brand-red"
              >
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-brand-ink/60">Unit</label>
              <select
                value={form.unit}
                onChange={(e) => setForm({ ...form, unit: e.target.value })}
                className="w-full rounded-lg border border-brand-cream-dark px-3 py-2 outline-none focus:border-brand-red"
              >
                {UNITS.map((u) => (
                  <option key={u}>{u}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-brand-ink/60">Stock quantity</label>
            <input
              required
              type="number"
              min="0"
              step="0.01"
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
              className="w-full rounded-lg border border-brand-cream-dark px-3 py-2 outline-none focus:border-brand-red"
            />
          </div>
          <button type="submit" className="w-full rounded-lg bg-brand-red py-2.5 font-bold text-white hover:bg-brand-red-dark">
            {editingId ? 'Save Changes' : 'Add Item'}
          </button>
        </form>
      </Modal>

      <Modal open={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)} title="Delete item?" width="max-w-sm">
        <p className="text-sm text-brand-ink/70">
          This will remove <span className="font-semibold text-brand-ink">{deleteTarget?.name}</span> from inventory. This can't be undone.
        </p>
        <div className="mt-5 flex justify-end gap-3">
          <button onClick={() => setDeleteTarget(null)} className="rounded-lg px-4 py-2 text-sm font-semibold text-brand-ink/60 hover:bg-brand-cream-dark">
            Cancel
          </button>
          <button onClick={confirmDelete} className="rounded-lg bg-brand-red px-4 py-2 text-sm font-bold text-white hover:bg-brand-red-dark">
            Delete
          </button>
        </div>
      </Modal>
    </>
  )
}
