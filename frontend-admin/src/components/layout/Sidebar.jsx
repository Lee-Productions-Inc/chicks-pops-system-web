import { NavLink } from 'react-router'
import {
  LayoutDashboard,
  ClipboardList,
  Package,
  Boxes,
  BarChart3,
  FileText,
  Users,
  Truck,
  Settings,
  LogOut,
} from 'lucide-react'
import Logo from '../common/Logo.jsx'
import { useAuth } from '../../context/AuthContext.jsx'

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/orders', label: 'Orders', icon: ClipboardList },
  { to: '/products', label: 'Products', icon: Package },
  { to: '/inventory', label: 'Inventory', icon: Boxes },
  { to: '/sales', label: 'Sales', icon: BarChart3 },
  { to: '/reports', label: 'Reports', icon: FileText },
  { to: '/customers', label: 'Customer', icon: Users },
  { to: '/delivery', label: 'Delivery', icon: Truck },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function Sidebar({ open, onClose }) {
  const { logout } = useAuth()

  return (
    <>
      {/* Mobile scrim */}
      {open && (
        <button
          aria-label="Close menu"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col overflow-hidden bg-gradient-to-b from-brand-red to-brand-red-dark text-white transition-transform lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center gap-3 px-6 pb-4 pt-6">
          <Logo size={44} />
          <div className="leading-tight">
            <p className="text-lg font-extrabold tracking-tight">CHICK'S POPS</p>
          </div>
        </div>
        <p className="px-6 pb-5 text-xs font-medium uppercase tracking-wide text-white/70">
          Inventory &amp; Sales Management
        </p>

        <nav className="flex-1 space-y-1 px-3">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-brand-yellow text-brand-red-deep shadow'
                    : 'text-white/90 hover:bg-white/10'
                }`
              }
            >
              <Icon className="h-5 w-5" strokeWidth={2.2} />
              {label}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={logout}
          className="mx-3 mb-4 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-white/90 hover:bg-white/10"
        >
          <LogOut className="h-5 w-5" strokeWidth={2.2} />
          Logout
        </button>

        {/* Checkered footer flourish, matches the brand's tablecloth motif */}
        <div
          className="h-10 w-full opacity-90"
          style={{
            backgroundImage:
              'linear-gradient(45deg, #ffffff22 25%, transparent 25%), linear-gradient(-45deg, #ffffff22 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ffffff22 75%), linear-gradient(-45deg, transparent 75%, #ffffff22 75%)',
            backgroundSize: '16px 16px',
            backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px',
          }}
        />
      </aside>
    </>
  )
}
