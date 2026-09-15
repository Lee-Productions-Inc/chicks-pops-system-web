import { useEffect, useMemo, useState } from 'react'
import { Check } from 'lucide-react'
import Topbar from '../components/layout/Topbar.jsx'
import StatusBadge from '../components/common/StatusBadge.jsx'
import Modal from '../components/common/Modal.jsx'
import { deliveryApi } from '../api/client.js'
import { mockDeliveries } from '../data/mockData.js'

const FILTERS = ['All', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled']
const STEPS = ['Preparing', 'Out for Delivery', 'Delivered']

export default function Delivery(props) {
  const [deliveries, setDeliveries] = useState(mockDeliveries)
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    deliveryApi
      .list()
      .then((res) => setDeliveries(res.data))
      .catch(() => {})
  }, [])

  const filtered = useMemo(
    () => (filter === 'All' ? deliveries : deliveries.filter((d) => d.status === filter)),
    [deliveries, filter],
  )

  function advanceStatus() {
    if (!selected || selected.status === 'Delivered' || selected.status === 'Cancelled') return
    const idx = STEPS.indexOf(selected.status)
    const next = STEPS[idx + 1]
    setDeliveries((list) => list.map((d) => (d.orderId === selected.orderId ? { ...d, status: next } : d)))
    setSelected((s) => ({ ...s, status: next }))
    deliveryApi.updateStatus(selected.orderId, next).catch(() => {})
  }

  return (
    <>
      <Topbar title="Delivery Management" {...props} />
      <main className="flex-1 space-y-4 p-4 sm:p-6">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                filter === f ? 'bg-brand-red text-white shadow' : 'bg-white text-brand-ink/70 hover:bg-brand-cream-dark'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-brand-cream-dark text-xs uppercase tracking-wide text-brand-ink/40">
                <th className="px-5 py-3">Order ID</th>
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Address</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-cream-dark">
              {filtered.map((d) => (
                <tr key={d.orderId}>
                  <td className="px-5 py-3.5 font-medium text-brand-ink">{d.orderId}</td>
                  <td className="px-5 py-3.5 text-brand-ink/70">{d.customer}</td>
                  <td className="max-w-[220px] truncate px-5 py-3.5 text-brand-ink/70">{d.address}</td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={d.status} />
                  </td>
                  <td className="px-5 py-3.5">
                    <button
                      onClick={() => setSelected(d)}
                      className="rounded-lg bg-brand-red px-4 py-1.5 text-xs font-bold text-white hover:bg-brand-red-dark"
                    >
                      Track
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.orderId || ''}>
        {selected && (
          <div className="space-y-5 text-sm">
            <div>
              <p className="text-brand-ink/50">Delivering to</p>
              <p className="font-medium text-brand-ink">{selected.customer}</p>
              <p className="text-brand-ink/70">{selected.address}</p>
            </div>

            {selected.status === 'Cancelled' ? (
              <div className="rounded-lg bg-status-red-bg px-3 py-2 text-status-red-text">This delivery was cancelled.</div>
            ) : (
              <ol className="space-y-4">
                {STEPS.map((step, idx) => {
                  const currentIdx = STEPS.indexOf(selected.status)
                  const done = idx <= currentIdx
                  return (
                    <li key={step} className="flex items-center gap-3">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                          done ? 'bg-status-green-text text-white' : 'bg-brand-cream-dark text-brand-ink/40'
                        }`}
                      >
                        {done ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                      </span>
                      <span className={done ? 'font-medium text-brand-ink' : 'text-brand-ink/40'}>{step}</span>
                    </li>
                  )
                })}
              </ol>
            )}

            {selected.status !== 'Delivered' && selected.status !== 'Cancelled' && (
              <button onClick={advanceStatus} className="w-full rounded-lg bg-brand-red py-2.5 font-bold text-white hover:bg-brand-red-dark">
                Mark as {STEPS[STEPS.indexOf(selected.status) + 1]}
              </button>
            )}
          </div>
        )}
      </Modal>
    </>
  )
}
