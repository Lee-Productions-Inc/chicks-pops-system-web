import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import OrderCard from '../../components/common/OrderCard.jsx'
import { useCart } from '../../context/CartContext.jsx'
import { ordersApi } from '../../api/client.js'
import { mockOrders } from '../../data/mockData.js'

export default function OrderHistory() {
  const [orders, setOrders] = useState(mockOrders)
  const [search, setSearch] = useState('')
  const { addItem } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    ordersApi
      .list()
      .then((res) => setOrders(res.data))
      .catch(() => {})
  }, [])

  const filtered = orders.filter(
    (o) => o.id.toLowerCase().includes(search.toLowerCase()) || o.items.toLowerCase().includes(search.toLowerCase()),
  )

  function handleReorder(order) {
    addItem({ productId: 'reorder-' + order.id, name: `Reorder: ${order.items}`, price: order.total, sauce: 'As before', extras: [], quantity: 1 })
    navigate('/cart')
  }

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-black text-brand-ink">Order History</h2>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by order ID or item…"
        className="w-full rounded-lg border border-brand-cream-dark px-4 py-2.5 text-sm outline-none focus:border-brand-red"
      />
      <div className="space-y-4">
        {filtered.map((order) => (
          <OrderCard key={order.id} order={order} onReorder={handleReorder} />
        ))}
        {filtered.length === 0 && <p className="py-8 text-center text-sm text-brand-ink/40">No matching orders.</p>}
      </div>
    </div>
  )
}
