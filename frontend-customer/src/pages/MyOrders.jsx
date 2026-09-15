import { useEffect, useMemo, useState } from 'react'
import { ClipboardList } from 'lucide-react'
import OrderCard from '../components/common/OrderCard.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useNavigate } from 'react-router'
import { ordersApi } from '../api/client.js'
import { mockOrders } from '../data/mockData.js'

const TABS = ['All Orders', 'Active', 'Past Orders']
const ACTIVE_STATUSES = ['Preparing', 'Out for Delivery']

export default function MyOrders() {
  const [orders, setOrders] = useState(mockOrders)
  const [tab, setTab] = useState('Active')
  const { addItem } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    ordersApi
      .list()
      .then((res) => setOrders(res.data))
      .catch(() => {})
  }, [])

  const filtered = useMemo(() => {
    if (tab === 'Active') return orders.filter((o) => ACTIVE_STATUSES.includes(o.status))
    if (tab === 'Past Orders') return orders.filter((o) => !ACTIVE_STATUSES.includes(o.status))
    return orders
  }, [orders, tab])

  function handleReorder(order) {
    // Demo reorder: we don't have structured line items for historical mock
    // orders, so this adds a placeholder line and sends the customer to
    // review their basket. Wire this to ordersApi.reorder(order.id) once
    // the backend returns the order's actual item list.
    addItem({ productId: 'reorder-' + order.id, name: `Reorder: ${order.items}`, price: order.total, sauce: 'As before', extras: [], quantity: 1 })
    navigate('/cart')
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center gap-3">
        <ClipboardList className="h-6 w-6 text-brand-red" />
        <div>
          <h1 className="text-2xl font-black text-brand-ink">My Orders</h1>
          <p className="text-sm text-brand-ink/50">Track your treats and revisit favorites</p>
        </div>
      </div>

      <div className="mb-5 flex gap-2">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
              tab === t ? 'bg-brand-red text-white shadow' : 'bg-brand-cream text-brand-ink/70 hover:bg-brand-cream-dark'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((order) => (
          <OrderCard key={order.id} order={order} onReorder={handleReorder} />
        ))}
        {filtered.length === 0 && <p className="py-10 text-center text-brand-ink/50">Nothing here yet.</p>}
      </div>
    </div>
  )
}
