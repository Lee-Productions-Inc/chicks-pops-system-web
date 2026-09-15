// Maps every status label used across the admin panel to a consistent
// color so "Preparing" (orders) and "Low stock" (inventory) both read
// as "amber" at a glance, etc. Add new statuses here, nowhere else.
const STATUS_STYLES = {
  Pending: 'bg-status-amber-bg text-status-amber-text',
  Preparing: 'bg-status-amber-bg text-status-amber-text',
  'Low stock': 'bg-status-amber-bg text-status-amber-text',
  'Low-Stock': 'bg-status-amber-bg text-status-amber-text',
  'Out for Delivery': 'bg-status-blue-bg text-status-blue-text',
  Delivered: 'bg-status-green-bg text-status-green-text',
  'In stock': 'bg-status-green-bg text-status-green-text',
  'In-Stock': 'bg-status-green-bg text-status-green-text',
  Cancelled: 'bg-status-red-bg text-status-red-text',
  'No stock': 'bg-status-red-bg text-status-red-text',
  'No-Stock': 'bg-status-red-bg text-status-red-text',
}

export default function StatusBadge({ status }) {
  const classes = STATUS_STYLES[status] || 'bg-brand-cream-dark text-brand-ink'
  return (
    <span className={`inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-semibold ${classes}`}>
      {status}
    </span>
  )
}
