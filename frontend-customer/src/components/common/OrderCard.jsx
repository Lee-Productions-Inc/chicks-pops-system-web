import { Link } from 'react-router'
import { Receipt, Bike, CheckCircle2, XCircle } from 'lucide-react'
import StatusBadge from './StatusBadge.jsx'

const STATUS_ICON = {
  Preparing: Receipt,
  'Out for Delivery': Bike,
  Delivered: CheckCircle2,
  Cancelled: XCircle,
}

const STATUS_ICON_BG = {
  Preparing: 'bg-status-amber-bg text-status-amber-text',
  'Out for Delivery': 'bg-status-blue-bg text-status-blue-text',
  Delivered: 'bg-status-green-bg text-status-green-text',
  Cancelled: 'bg-status-red-bg text-status-red-text',
}

export default function OrderCard({ order, onReorder }) {
  const Icon = STATUS_ICON[order.status] || Receipt
  const isActive = order.status === 'Preparing' || order.status === 'Out for Delivery'

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-brand-cream-dark bg-white p-4 shadow-sm sm:flex-row sm:items-center">
      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${STATUS_ICON_BG[order.status] || 'bg-brand-cream-dark'}`}>
        <Icon className="h-5 w-5" />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-bold text-brand-ink">{order.id}</p>
          <StatusBadge status={order.status} />
        </div>
        <p className="text-xs text-brand-ink/50">{order.date}</p>
        <p className="mt-1 truncate text-sm text-brand-ink/70">{order.items}</p>
      </div>

      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:justify-center">
        <p className="font-bold text-brand-ink">₱{order.total.toFixed(2)}</p>
        {isActive ? (
          <Link
            to={`/track/${order.id.replace('#', '')}`}
            className="flex items-center gap-1.5 rounded-lg bg-brand-red px-4 py-2 text-xs font-bold text-white hover:bg-brand-red-dark"
          >
            Track Order
          </Link>
        ) : order.status === 'Delivered' ? (
          <button
            onClick={() => onReorder?.(order)}
            className="rounded-lg border border-brand-red px-4 py-2 text-xs font-bold text-brand-red hover:bg-brand-red hover:text-white"
          >
            Reorder
          </button>
        ) : (
          <button
            onClick={() => onReorder?.(order)}
            className="rounded-lg border border-brand-cream-dark px-4 py-2 text-xs font-bold text-brand-ink/50 hover:bg-brand-cream-dark"
          >
            Reorder
          </button>
        )}
      </div>
    </div>
  )
}
