import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { ShoppingBasket, Landmark, Smartphone } from 'lucide-react'
import CartItem from '../components/common/CartItem.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { ordersApi } from '../api/client.js'
import { mockAddresses } from '../data/mockData.js'

const DELIVERY_FEE = 30

export default function Cart() {
  const { items, subtotal, clearCart } = useCart()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [placing, setPlacing] = useState(false)
  const address = mockAddresses.find((a) => a.isDefault) || mockAddresses[0]

  const total = items.length ? subtotal + DELIVERY_FEE : 0

  async function handlePlaceOrder() {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/cart' } })
      return
    }
    setPlacing(true)
    try {
      const { data } = await ordersApi.create({
        items,
        addressId: address?.id,
        paymentMethod,
        subtotal,
        deliveryFee: DELIVERY_FEE,
        total,
      })
      clearCart()
      navigate(`/order-confirmed/${data?.id ?? 'CP-NEW'}`)
    } catch {
      // 🔧 Backend not connected yet in this demo — simulate success so the
      // flow is fully clickable. Remove this fallback once /orders is live.
      clearCart()
      navigate('/order-confirmed/CP-DEMO')
    } finally {
      setPlacing(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
        <ShoppingBasket className="h-12 w-12 text-brand-ink/20" />
        <h1 className="mt-4 text-xl font-bold text-brand-ink">Your basket is empty</h1>
        <p className="mt-1 text-sm text-brand-ink/50">Add something crispy from the menu to get started.</p>
        <Link to="/menu" className="mt-5 rounded-lg bg-brand-red px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-red-dark">
          Browse the Menu
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      <h1 className="mb-6 flex items-center gap-2 text-2xl font-black text-brand-ink">
        <ShoppingBasket className="h-6 w-6 text-brand-red" /> YOUR BASKET
      </h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]">
        <div className="rounded-2xl border border-brand-cream-dark bg-white p-5">
          {items.map((item) => (
            <CartItem key={item.cartId} item={item} />
          ))}
        </div>

        <div className="h-fit space-y-5 rounded-2xl border border-brand-cream-dark bg-white p-5">
          <div>
            <div className="mb-1 flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wide text-brand-ink/50">Delivery To</p>
              <Link to="/account/addresses" className="text-xs font-semibold text-brand-red hover:underline">
                Edit
              </Link>
            </div>
            {address ? (
              <div className="rounded-lg bg-brand-cream/60 px-3 py-2.5 text-sm">
                <p className="font-semibold text-brand-ink">{address.label}</p>
                <p className="text-brand-ink/60">
                  {address.line}, {address.area}
                </p>
              </div>
            ) : (
              <p className="text-sm text-brand-ink/50">Add a delivery address in your account to continue.</p>
            )}
          </div>

          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-brand-ink/50">Payment Method</p>
            <div className="space-y-2">
              <label
                className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 text-sm ${
                  paymentMethod === 'cod' ? 'border-brand-red bg-status-red-bg/40' : 'border-brand-cream-dark'
                }`}
              >
                <input type="radio" name="payment" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="h-4 w-4 accent-brand-red" />
                <Landmark className="h-4 w-4 text-brand-ink/50" /> Cash on Delivery
              </label>
              <label
                className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 text-sm ${
                  paymentMethod === 'gcash' ? 'border-brand-red bg-status-red-bg/40' : 'border-brand-cream-dark'
                }`}
              >
                <input type="radio" name="payment" checked={paymentMethod === 'gcash'} onChange={() => setPaymentMethod('gcash')} className="h-4 w-4 accent-brand-red" />
                <Smartphone className="h-4 w-4 text-brand-ink/50" /> GCash
              </label>
            </div>
          </div>

          <div className="space-y-1.5 border-t border-brand-cream-dark pt-4 text-sm">
            <div className="flex justify-between text-brand-ink/60">
              <span>Subtotal</span>
              <span>₱{subtotal}</span>
            </div>
            <div className="flex justify-between text-brand-ink/60">
              <span>Delivery Fee</span>
              <span>₱{DELIVERY_FEE}</span>
            </div>
            <div className="flex justify-between pt-1 text-base font-black text-brand-ink">
              <span>TOTAL AMOUNT</span>
              <span>₱{total}</span>
            </div>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={placing}
            className="w-full rounded-lg bg-brand-red py-3 text-sm font-bold text-white shadow-md hover:bg-brand-red-dark disabled:opacity-60"
          >
            {placing ? 'Placing order…' : 'PLACE ORDER'}
          </button>
          <p className="text-center text-xs text-brand-ink/40">Estimated arrival: 25 - 35 mins</p>
        </div>
      </div>
    </div>
  )
}
