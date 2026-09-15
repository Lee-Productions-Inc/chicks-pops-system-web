import { Link, useParams } from 'react-router'
import { CheckCircle2 } from 'lucide-react'

export default function OrderConfirmation() {
  const { orderId } = useParams()

  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-20 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-status-green-bg">
        <CheckCircle2 className="h-9 w-9 text-status-green-text" />
      </span>
      <h1 className="mt-5 text-2xl font-black text-brand-ink">Order Placed!</h1>
      <p className="mt-2 text-sm text-brand-ink/60">
        Order <span className="font-semibold text-brand-ink">#{orderId}</span> is confirmed. We'll start preparing it right away.
      </p>

      <div className="mt-8 flex w-full flex-col gap-3">
        <Link to={`/track/${orderId}`} className="w-full rounded-lg bg-brand-red py-3 text-sm font-bold text-white hover:bg-brand-red-dark">
          Track Order
        </Link>
        <Link to="/menu" className="w-full rounded-lg border border-brand-cream-dark py-3 text-sm font-bold text-brand-ink/70 hover:bg-brand-cream">
          Back to Menu
        </Link>
      </div>
    </div>
  )
}
