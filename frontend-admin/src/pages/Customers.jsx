import { useEffect, useMemo, useState } from 'react'
import Topbar from '../components/layout/Topbar.jsx'
import StatusBadge from '../components/common/StatusBadge.jsx'
import Modal from '../components/common/Modal.jsx'
import { customersApi } from '../api/client.js'
import { mockCustomers } from '../data/mockData.js'

export default function Customers(props) {
  const [customers, setCustomers] = useState(mockCustomers)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    customersApi
      .list()
      .then((res) => setCustomers(res.data))
      .catch(() => {})
  }, [])

  const filtered = useMemo(
    () =>
      customers.filter(
        (c) =>
          c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.email.toLowerCase().includes(search.toLowerCase()),
      ),
    [customers, search],
  )

  function toggleStatus(customer) {
    const next = customer.status === 'Active' ? 'Blocked' : 'Active'
    setCustomers((list) => list.map((c) => (c.id === customer.id ? { ...c, status: next } : c)))
    setSelected((s) => (s ? { ...s, status: next } : s))
    customersApi.updateStatus(customer.id, next).catch(() => {})
  }

  return (
    <>
      <Topbar showSearch searchValue={search} onSearchChange={setSearch} {...props} />
      <main className="flex-1 space-y-4 p-4 sm:p-6">
        <h1 className="text-xl font-bold text-brand-ink">Customer Management</h1>

        <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-brand-cream-dark text-xs uppercase tracking-wide text-brand-ink/40">
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Contact</th>
                <th className="px-5 py-3">Orders</th>
                <th className="px-5 py-3">Total Spent</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-cream-dark">
              {filtered.map((c) => (
                <tr key={c.id}>
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-brand-ink">{c.name}</p>
                    <p className="text-xs text-brand-ink/50">Joined {c.joined}</p>
                  </td>
                  <td className="px-5 py-3.5 text-brand-ink/70">
                    <p>{c.email}</p>
                    <p className="text-xs">{c.phone}</p>
                  </td>
                  <td className="px-5 py-3.5 text-brand-ink/70">{c.orders}</td>
                  <td className="px-5 py-3.5 text-brand-ink/70">₱{c.totalSpent.toLocaleString()}</td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={c.status === 'Active' ? 'In stock' : 'Cancelled'} />
                  </td>
                  <td className="px-5 py-3.5">
                    <button
                      onClick={() => setSelected(c)}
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
                    No customers match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.name || ''}>
        {selected && (
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-brand-ink/50">Email</p>
                <p className="font-medium text-brand-ink">{selected.email}</p>
              </div>
              <div>
                <p className="text-brand-ink/50">Phone</p>
                <p className="font-medium text-brand-ink">{selected.phone}</p>
              </div>
              <div>
                <p className="text-brand-ink/50">Total orders</p>
                <p className="font-medium text-brand-ink">{selected.orders}</p>
              </div>
              <div>
                <p className="text-brand-ink/50">Total spent</p>
                <p className="font-medium text-brand-ink">₱{selected.totalSpent.toLocaleString()}</p>
              </div>
            </div>
            <button
              onClick={() => toggleStatus(selected)}
              className={`w-full rounded-lg py-2.5 text-sm font-bold text-white ${
                selected.status === 'Active' ? 'bg-status-red-text hover:opacity-90' : 'bg-status-green-text hover:opacity-90'
              }`}
            >
              {selected.status === 'Active' ? 'Block Customer' : 'Unblock Customer'}
            </button>
          </div>
        )}
      </Modal>
    </>
  )
}
