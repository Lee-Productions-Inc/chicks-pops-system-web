import { Link } from 'react-router'
import Logo from '../common/Logo.jsx'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-brand-cream-dark bg-brand-cream">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <Logo size={36} />
              <span className="text-lg font-black text-brand-red">CHICK'S POPS</span>
            </div>
            <p className="mt-2 text-sm text-brand-ink/60">Crispy • Fresh • Tasty</p>
          </div>

          <div>
            <p className="mb-3 text-sm font-bold text-brand-ink">Company</p>
            <ul className="space-y-2 text-sm text-brand-ink/60">
              <li><Link to="/menu" className="hover:text-brand-red">Menu</Link></li>
              <li><Link to="/support" className="hover:text-brand-red">Support</Link></li>
              <li><Link to="/orders" className="hover:text-brand-red">Track an order</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-3 text-sm font-bold text-brand-ink">Legal</p>
            <ul className="space-y-2 text-sm text-brand-ink/60">
              <li><Link to="/legal/terms" className="hover:text-brand-red">Terms &amp; Conditions</Link></li>
              <li><Link to="/legal/privacy" className="hover:text-brand-red">Privacy Policy</Link></li>
              <li><Link to="/legal/data-usage" className="hover:text-brand-red">Data Usage &amp; Cookies</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-brand-cream-dark pt-6 text-xs text-brand-ink/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Chick's Pops. All rights reserved.</p>
          <p>Made with 🐔 in the Philippines.</p>
        </div>
      </div>
    </footer>
  )
}
