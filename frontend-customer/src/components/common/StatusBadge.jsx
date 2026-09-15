const STATUS_STYLES = {
  Preparing: 'bg-status-amber-bg text-status-amber-text',
  'Out for Delivery': 'bg-status-blue-bg text-status-blue-text',
  Delivered: 'bg-status-green-bg text-status-green-text',
  Cancelled: 'bg-status-red-bg text-status-red-text',
}

export default function StatusBadge({ status }) {
  const classes = STATUS_STYLES[status] || 'bg-brand-cream-dark text-brand-ink'
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${classes}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  )
}
