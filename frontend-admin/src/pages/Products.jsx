import { useEffect, useMemo, useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import Topbar from '../components/layout/Topbar.jsx'
import StatusBadge from '../components/common/StatusBadge.jsx'
import Modal from '../components/common/Modal.jsx'
import { productsApi } from '../api/client.js'
import { mockProducts, productCategories } from '../data/mockData.js'

function statusForStock(stock) {
  if (stock <= 0) return 'No-Stock'
  if (stock <= 20) return 'Low-Stock'
  return 'In-Stock'
}

const EMPTY_FORM = { name: '', category: 'Chicken meals', price: '', stock: '' }

export default function Products(props) {
  const [products, setProducts] = useState(mockProducts)
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [deleteTarget, setDeleteTarget] = useState(null)

  useEffect(() => {
    productsApi
      .list()
      .then((res) => setProducts(res.data))
      .catch(() => {})
  }, [])

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [products, activeCategory, search])

  function openAdd() {
    setEditingId(null)
    setForm(EMPTY_FORM)
    setModalOpen(true)
  }

  function openEdit(product) {
    setEditingId(product.id)
    setForm({ name: product.name, category: product.category, price: product.price, stock: product.stock })
    setModalOpen(true)
  }

  async function handleSave(e) {
    e.preventDefault()
    const stock = Number(form.stock)
    const price = Number(form.price)
    const payload = { ...form, price, stock, status: statusForStock(stock) }

    if (editingId) {
      setProducts((list) => list.map((p) => (p.id === editingId ? { ...p, ...payload } : p)))
      productsApi.update(editingId, payload).catch(() => {})
    } else {
      setProducts((list) => [...list, { ...payload, id: Date.now() }])
      productsApi.create(payload).catch(() => {})
    }
    setModalOpen(false)
  }

  function confirmDelete() {
    setProducts((list) => list.filter((p) => p.id !== deleteTarget.id))
    productsApi.remove(deleteTarget.id).catch(() => {})
    setDeleteTarget(null)
  }

  return (
    <>
      <Topbar showSearch searchValue={search} onSearchChange={setSearch} {...props} />
      <main className="flex-1 space-y-4 p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-brand-ink">Product management</h1>
          <button
            onClick={openAdd}
            className="flex items-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-bold text-white shadow hover:bg-brand-red-dark"
          >
            <Plus className="h-4 w-4" /> Add Product
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {productCategories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                activeCategory === c ? 'bg-brand-red text-white shadow' : 'bg-white text-brand-ink/70 hover:bg-brand-cream-dark'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-brand-cream-dark text-xs uppercase tracking-wide text-brand-ink/40">
                <th className="px-5 py-3">Image</th>
                <th className="px-5 py-3">Product name</th>
                <th className="px-5 py-3">Price</th>
                <th className="px-5 py-3">Stock</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-cream-dark">
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td className="px-5 py-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-cream-dark text-xl">🍗</span>
                  </td>
                  <td className="px-5 py-3.5 font-medium text-brand-ink">{p.name}</td>
                  <td className="px-5 py-3.5 text-brand-ink/70">₱{p.price.toFixed(2)}</td>
                  <td className="px-5 py-3.5 text-brand-ink/70">{p.stock}</td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <button onClick={() => openEdit(p)} aria-label={`Edit ${p.name}`} className="text-brand-ink/50 hover:text-brand-ink">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button onClick={() => setDeleteTarget(p)} aria-label={`Delete ${p.name}`} className="text-brand-red hover:text-brand-red-dark">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-brand-ink/50">
                    No products match this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit Product' : 'Add Product'}>
        <form onSubmit={handleSave} className="space-y-4 text-sm">
          <div>
            <label className="mb-1 block text-brand-ink/60">Product name</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-lg border border-brand-cream-dark px-3 py-2 outline-none focus:border-brand-red"
            />
          </div>
          <div>
            <label className="mb-1 block text-brand-ink/60">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full rounded-lg border border-brand-cream-dark px-3 py-2 outline-none focus:border-brand-red"
            >
              {productCategories.filter((c) => c !== 'All').map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-brand-ink/60">Price (₱)</label>
              <input
                required
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full rounded-lg border border-brand-cream-dark px-3 py-2 outline-none focus:border-brand-red"
              />
            </div>
            <div>
              <label className="mb-1 block text-brand-ink/60">Stock</label>
              <input
                required
                type="number"
                min="0"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className="w-full rounded-lg border border-brand-cream-dark px-3 py-2 outline-none focus:border-brand-red"
              />
            </div>
          </div>
          <button type="submit" className="w-full rounded-lg bg-brand-red py-2.5 font-bold text-white hover:bg-brand-red-dark">
            {editingId ? 'Save Changes' : 'Add Product'}
          </button>
        </form>
      </Modal>

      <Modal open={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)} title="Delete product?" width="max-w-sm">
        <p className="text-sm text-brand-ink/70">
          This will remove <span className="font-semibold text-brand-ink">{deleteTarget?.name}</span> from the menu. This can't be undone.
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
