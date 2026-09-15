import { useParams } from 'react-router'
import { Phone, MapPin, Star, Info } from 'lucide-react'
import { mockAddresses } from '../data/mockData.js'

const STEPS = [
  { key: 'placed', label: 'Order Placed', note: "We've received your request", time: '11:20 AM' },
  { key: 'preparing', label: 'Preparing', note: 'Sizzling in the kitchen', time: '11:35 AM' },
  { key: 'out', label: 'Out for Delivery', note: 'Your rider is on the way!', time: '11:55 AM' },
  { key: 'delivered', label: 'Delivered', note: 'Enjoy your pops!', time: null },
]

export default function TrackOrder() {
  const { orderId } = useParams()
  const currentStepIndex = 2 // demo: "Out for Delivery" — wire to the order's real status
  const address = mockAddresses[0]

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
        <div className="flex min-h-[320px] flex-col items-center justify-center gap-2 rounded-2xl bg-brand-cream text-brand-ink/40 lg:min-h-[480px]">
          <MapPin className="h-8 w-8" />
          <p className="text-sm font-medium">Live map placeholder</p>
          <p className="max-w-xs text-center text-xs">
            Wire this panel to Google Maps or Mapbox using VITE_MAPS_PUBLIC_KEY — see SETUP_AND_SECURITY.md.
          </p>
        </div>

        <div className="space-y-5">
          <div>
            <div className="mb-1 flex items-center justify-between">
              <h1 className="text-xl font-black text-brand-ink">ON ITS WAY!</h1>
              <span className="rounded-full bg-brand-red px-3 py-1 text-xs font-bold text-white">EST. 12–15 MINS</span>
            </div>
            <p className="text-sm text-brand-ink/50">Order #{orderId} · 4 items</p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-brand-cream-dark bg-white p-4">
            <span className="h-12 w-12 shrink-0 rounded-full bg-brand-cream-dark" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-ink/40">Your Rider</p>
              <p className="truncate font-bold text-brand-ink">Marco "The Flash"</p>
              <p className="flex items-center gap-1 text-xs text-brand-ink/50">
                <Star className="h-3 w-3 fill-brand-yellow text-brand-yellow" /> 4.9 (2.4k Deliveries)
              </p>
            </div>
            <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-red text-white" aria-label="Call rider">
              <Phone className="h-4 w-4" />
            </button>
          </div>

          <div className="rounded-2xl border border-brand-cream-dark bg-white p-4">
            <p className="mb-4 text-sm font-bold text-brand-ink">Order Progress</p>
            <ol className="space-y-4">
              {STEPS.map((step, idx) => {
                const done = idx <= currentStepIndex
                return (
                  <li key={step.key} className="flex gap-3">
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                        done ? 'bg-status-green-text text-white' : 'bg-brand-cream-dark text-brand-ink/40'
                      }`}
                    >
                      {done ? '✓' : idx + 1}
                    </span>
                    <div>
                      <p className={`text-sm font-semibold ${done ? 'text-brand-ink' : 'text-brand-ink/40'}`}>{step.label}</p>
                      <p className="text-xs text-brand-ink/40">
                        {step.time ? `${step.time} · ` : ''}
                        {step.note}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>

          <div className="rounded-2xl border border-brand-cream-dark bg-white p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-brand-ink/40">
              <MapPin className="h-3.5 w-3.5" /> Delivery Address
            </p>
            <p className="mt-1 text-sm text-brand-ink/80">
              {address.line}, {address.area}
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-brand-ink/50">
              <Info className="h-3.5 w-3.5" /> "Leave at front door"
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
