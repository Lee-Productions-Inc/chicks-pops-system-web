import { useState } from 'react'
import { Plus, Trash2, Smartphone, CreditCard, ShieldCheck } from 'lucide-react'
import { paymentMethodsApi } from '../../api/client.js'
import { mockPaymentMethods } from '../../data/mockData.js'

export default function PaymentMethods() {
  const [methods, setMethods] = useState(mockPaymentMethods)

  function handleRemove(id) {
    setMethods((list) => list.filter((m) => m.id !== id))
    paymentMethodsApi.remove(id).catch(() => {})
  }

  function handleLinkGcash() {
    // 🔧 In production this should redirect into your payment gateway's
    // (e.g. PayMongo) linking flow, never collect the GCash number directly
    // in this form. See SETUP_AND_SECURITY.md → "Payments".
    alert('This demo button would redirect to your payment gateway\'s secure linking flow.')
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-brand-ink">Payment Methods</h2>
      </div>

      <div className="flex items-start gap-3 rounded-2xl bg-status-blue-bg p-4 text-sm text-status-blue-text">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
        <p>We never see or store your full card or GCash number — linking happens securely through our payment partner.</p>
      </div>

      <div className="space-y-3">
        {methods.map((m) => (
          <div key={m.id} className="flex items-center gap-4 rounded-2xl border border-brand-cream-dark bg-white p-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-status-blue text-white">
              {m.type === 'GCash' ? <Smartphone className="h-5 w-5" /> : <CreditCard className="h-5 w-5" />}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-brand-ink">{m.label}</p>
                {m.isDefault && <span className="rounded-full bg-status-green-bg px-2 py-0.5 text-[10px] font-bold text-status-green-text">DEFAULT</span>}
              </div>
              <p className="text-sm tracking-widest text-brand-ink/50">{m.maskedNumber}</p>
            </div>
            <button onClick={() => handleRemove(m.id)} aria-label={`Remove ${m.label}`} className="text-brand-ink/40 hover:text-brand-red">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
        {methods.length === 0 && <p className="py-8 text-center text-sm text-brand-ink/40">No payment methods linked yet.</p>}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          onClick={handleLinkGcash}
          className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-brand-cream-dark bg-brand-cream/40 py-4 text-sm font-semibold text-brand-ink/70 hover:bg-brand-cream"
        >
          <Plus className="h-4 w-4" /> Link GCash
        </button>
        <button
          onClick={handleLinkGcash}
          className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-brand-cream-dark bg-brand-cream/40 py-4 text-sm font-semibold text-brand-ink/70 hover:bg-brand-cream"
        >
          <Plus className="h-4 w-4" /> Add Card
        </button>
      </div>
    </div>
  )
}
