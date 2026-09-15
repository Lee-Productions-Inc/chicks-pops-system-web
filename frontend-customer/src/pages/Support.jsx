import { Mail, Phone, MessageCircle } from 'lucide-react'

export default function Support() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-black text-brand-ink">Support</h1>
      <p className="mt-2 text-sm text-brand-ink/60">Need help with an order, your account, or something else? We're here.</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-brand-cream-dark bg-white p-5 text-center">
          <Mail className="mx-auto h-6 w-6 text-brand-red" />
          <p className="mt-2 text-sm font-bold text-brand-ink">Email</p>
          <p className="text-xs text-brand-ink/50">hello@chickspops.com</p>
        </div>
        <div className="rounded-2xl border border-brand-cream-dark bg-white p-5 text-center">
          <Phone className="mx-auto h-6 w-6 text-brand-red" />
          <p className="mt-2 text-sm font-bold text-brand-ink">Call / SMS</p>
          <p className="text-xs text-brand-ink/50">+63 917 000 0000</p>
        </div>
        <div className="rounded-2xl border border-brand-cream-dark bg-white p-5 text-center">
          <MessageCircle className="mx-auto h-6 w-6 text-brand-red" />
          <p className="mt-2 text-sm font-bold text-brand-ink">Chat</p>
          <p className="text-xs text-brand-ink/50">Mon–Sun, 10AM–9PM</p>
        </div>
      </div>

      <p className="mt-8 text-xs text-brand-ink/40">
        For order-specific issues, please have your order ID ready — you'll find it in{' '}
        <a href="/account/orders" className="font-semibold text-brand-red hover:underline">Order History</a>.
      </p>
    </div>
  )
}
