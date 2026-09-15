import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import { Search, ShoppingBasket, Menu, X } from 'lucide-react'
import Logo from '../common/Logo.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useCart } from '../../context/CartContext.jsx'
import { navCategories } from '../../data/mockData.js'

export default function Header() {
  const { user, isAuthenticated } = useAuth()
  const { itemCount } = useCart()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [search, setSearch] = useState('')

  function handleSearchSubmit(e) {
    e.preventDefault()
    if (search.trim()) navigate(`/menu?search=${encodeURIComponent(search.trim())}`)
  }

  return (
    <header className="sticky top-0 z-30 border-b border-brand-cream-dark bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link to="/menu" className="flex items-center gap-2">
          <Logo size={40} />
          <span className="hidden text-lg font-black tracking-tight text-brand-red sm:inline">CHICK'S POPS</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navCategories.map((c) => (
            <NavLink
              key={c}
              to={`/menu?category=${encodeURIComponent(c)}`}
              className={({ isActive }) =>
                `text-sm font-semibold ${isActive ? 'text-brand-red' : 'text-brand-ink/70 hover:text-brand-red'}`
              }
            >
              {c}
            </NavLink>
          ))}
        </nav>

        <form onSubmit={handleSearchSubmit} className="ml-auto hidden max-w-xs flex-1 items-center gap-2 rounded-full bg-brand-cream px-4 py-2 md:flex">
          <Search className="h-4 w-4 text-brand-ink/40" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for pops, sides..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-brand-ink/40"
          />
        </form>

        <Link to="/cart" className="relative rounded-full bg-brand-cream p-2.5 md:ml-0" aria-label="View basket">
          <ShoppingBasket className="h-5 w-5 text-brand-ink" />
          {itemCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-red text-[10px] font-bold text-white">
              {itemCount}
            </span>
          )}
        </Link>

        {isAuthenticated ? (
          <Link to="/account" className="hidden items-center gap-2 sm:flex">
            <span className="h-9 w-9 rounded-full bg-brand-cream-dark" />
            <span className="text-sm font-semibold text-brand-ink">Hi, {user?.name?.split(' ')[0]}!</span>
          </Link>
        ) : (
          <div className="hidden items-center gap-2 sm:flex">
            <Link to="/login" className="text-sm font-semibold text-brand-ink/70 hover:text-brand-red">
              Sign In
            </Link>
            <Link to="/register" className="rounded-lg bg-brand-red px-4 py-2 text-sm font-bold text-white hover:bg-brand-red-dark">
              Join
            </Link>
          </div>
        )}

        <button onClick={() => setMobileOpen((v) => !v)} className="rounded-lg p-1.5 lg:hidden" aria-label="Toggle menu">
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="flex flex-col gap-1 border-t border-brand-cream-dark px-4 pb-4 pt-2 lg:hidden">
          {navCategories.map((c) => (
            <Link
              key={c}
              to={`/menu?category=${encodeURIComponent(c)}`}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-brand-ink/80 hover:bg-brand-cream"
            >
              {c}
            </Link>
          ))}
          {!isAuthenticated && (
            <div className="mt-2 flex gap-2 px-3">
              <Link to="/login" className="flex-1 rounded-lg border border-brand-cream-dark py-2 text-center text-sm font-semibold">
                Sign In
              </Link>
              <Link to="/register" className="flex-1 rounded-lg bg-brand-red py-2 text-center text-sm font-bold text-white">
                Join
              </Link>
            </div>
          )}
        </nav>
      )}
    </header>
  )
}
