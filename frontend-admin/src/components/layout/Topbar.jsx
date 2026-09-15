import { useEffect, useState } from 'react'
import { Menu, Search, Bell } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'

export default function Topbar({ title, subtitle, showSearch = false, searchValue = '', onSearchChange, onMenuClick }) {
  const { user } = useAuth()
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000)
    return () => clearInterval(timer)
  }, [])

  const dateLabel = now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
  const timeLabel = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })

  return (
    <header className="sticky top-0 z-20 border-b border-brand-cream-dark bg-brand-cream/95 px-4 py-4 backdrop-blur sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <button onClick={onMenuClick} className="rounded-lg p-1.5 hover:bg-brand-cream-dark lg:hidden">
            <Menu className="h-5 w-5" />
          </button>
          {showSearch ? (
            <div className="hidden items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm sm:flex sm:w-72">
              <Search className="h-4 w-4 text-brand-ink/40" />
              <input
                type="text"
                placeholder="Search anything..."
                value={searchValue}
                onChange={(e) => onSearchChange?.(e.target.value)}
                className="w-full bg-transparent text-sm outline-none placeholder:text-brand-ink/40"
              />
            </div>
          ) : (
            <div className="min-w-0">
              {title && <h1 className="truncate text-xl font-bold text-brand-ink">{title}</h1>}
              {subtitle && <p className="truncate text-sm text-brand-ink/60">{subtitle}</p>}
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          <button className="relative rounded-full bg-white p-2 shadow-sm" aria-label="Notifications">
            <Bell className="h-5 w-5 text-brand-ink/70" />
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-brand-red" />
          </button>
          <div className="hidden items-center gap-2 sm:flex">
            <span className="h-9 w-9 rounded-full bg-brand-cream-dark" />
            <div className="text-sm leading-tight">
              <p className="font-semibold text-brand-ink">{user?.name || 'Admin'}</p>
              <p className="text-xs text-brand-ink/50">{user?.role || 'Administrator'}</p>
            </div>
          </div>
          <div className="hidden text-right text-xs text-brand-ink/50 md:block">
            <p>{dateLabel}</p>
            <p>{timeLabel}</p>
          </div>
        </div>
      </div>
    </header>
  )
}
