// NOTE: iconColor/accent are real CSS color values (hex or var(--...)), applied
// via inline `style`, not Tailwind class names. Building class names like
// `text-${iconColor}` from a prop would silently produce no styles at all —
// Tailwind's scanner only generates utilities it can see as literal strings
// in source, so a runtime-interpolated class name is invisible to the build.
export default function StatCard({ icon: Icon, iconColor = 'var(--color-brand-red)', label, value, change, accent }) {
  const isPositive = typeof change === 'number' ? change >= 0 : true
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
      {Icon && (
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
          style={{ backgroundColor: accent || 'var(--color-brand-cream-dark)' }}
        >
          <Icon className="h-5 w-5" strokeWidth={2.2} style={{ color: iconColor }} />
        </span>
      )}
      <div className="min-w-0">
        <p className="truncate text-sm text-brand-ink/60">{label}</p>
        <p className="text-xl font-bold text-brand-ink">{value}</p>
        {typeof change === 'number' && (
          <p className={`text-xs font-medium ${isPositive ? 'text-status-green-text' : 'text-status-red-text'}`}>
            {isPositive ? '↑' : '↓'} {Math.abs(change)}% than yesterday
          </p>
        )}
      </div>
    </div>
  )
}
