import { useEffect, useMemo, useState } from 'react'
import Topbar from '../components/layout/Topbar.jsx'
import StatusBadge from '../components/common/StatusBadge.jsx'
import Modal from '../components/common/Modal.jsx'
import { ordersApi } from '../api/client.js'
import { mockOrders } from '../data/mockData.js'

const FILTERS = ['All', 'Pending', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled']
const STATUS_OPTIONS = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled']

export default function Orders(props) {
  const [orders, setOrders] = useState(mockOrders)
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    ordersApi
      .list()
      .then((res) => setOrders(res.data))
      .catch(() => {})
  }, [])

  const filtered = useMemo(
    () => (filter === 'All' ? orders : orders.filter((o) => o.status === filter)),
    [orders, filter],
  )

  async function handleStatusChange(newStatus) {
    if (!selected) return
    setSaving(true)
    const previous = orders
    // Optimistic update so the admin isn't staring at a spinner for a simple status change.
    setOrders((list) => list.map((o) => (o.id === selected.id ? { ...o, status: newStatus } : o)))
    setSelected((s) => ({ ...s, status: newStatus }))
    try {
      await ordersApi.updateStatus(selected.id, newStatus)
    } catch {
      setOrders(previous) // roll back if the API call actually fails
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <Topbar title="Orders" {...props} />
      <main className="flex-1 space-y-4 p-4 sm:p-6">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                filter === f
                  ? 'bg-brand-red text-white shadow'
                  : 'bg-white text-brand-ink/70 hover:bg-brand-cream-dark'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-brand-cream-dark text-xs uppercase tracking-wide text-brand-ink/40">
                <th className="px-5 py-3">Order ID</th>
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Items</th>
                <th className="px-5 py-3">Total</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-cream-dark">
              {filtered.map((o) => (
                <tr key={o.id}>
                  <td className="px-5 py-3.5 font-medium text-brand-ink">{o.id}</td>
                  <td className="px-5 py-3.5 text-brand-ink/70">{o.customer}</td>
                  <td className="px-5 py-3.5 text-brand-ink/70">{o.items} Items</td>
                  <td className="px-5 py-3.5 text-brand-ink/70">₱{o.total.toLocaleString()}</td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={o.status} />
                  </td>
                  <td className="px-5 py-3.5">
                    <button
                      onClick={() => setSelected(o)}
                      className="rounded-lg bg-brand-red px-4 py-1.5 text-xs font-bold text-white hover:bg-brand-red-dark"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-brand-ink/50">
                    No orders in this status.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.id || ''}>
        {selected && (
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-brand-ink/50">Customer</p>
                <p className="font-medium text-brand-ink">{selected.customer}</p>
              </div>
              <div>
                <p className="text-brand-ink/50">Items</p>
                <p className="font-medium text-brand-ink">{selected.items} items</p>
              </div>
              <div>
                <p className="text-brand-ink/50">Total</p>
                <p className="font-medium text-brand-ink">₱{selected.total.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-brand-ink/50">Current status</p>
                <StatusBadge status={selected.status} />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-brand-ink/50">Update status</label>
              <select
                value={selected.status}
                disabled={saving}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="w-full rounded-lg border border-brand-cream-dark px-3 py-2 text-sm outline-none focus:border-brand-red"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
