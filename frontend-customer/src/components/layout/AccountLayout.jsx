import { NavLink, Outlet } from 'react-router'
import { User, MapPin, CreditCard, History, Settings, LogOut } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'

const NAV_ITEMS = [
  { to: '/account', label: 'My Profile', icon: User, end: true },
  { to: '/account/addresses', label: 'Addresses', icon: MapPin },
  { to: '/account/payment-methods', label: 'Payment Methods', icon: CreditCard },
  { to: '/account/orders', label: 'Order History', icon: History },
  { to: '/account/settings', label: 'Settings', icon: Settings },
]

export default function AccountLayout() {
  const { logout } = useAuth()

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-2xl font-bold text-brand-ink">Account</h1>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[220px_1fr]">
        <nav className="flex gap-2 overflow-x-auto lg:flex-col lg:gap-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  isActive ? 'bg-brand-red text-white shadow' : 'text-brand-ink/70 hover:bg-brand-cream'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
          <button
            onClick={logout}
            className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-2.5 text-left text-sm font-semibold text-brand-ink/70 hover:bg-brand-cream"
          >
            <LogOut className="h-4 w-4" />
            Log Out
          </button>
        </nav>

        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
