import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'

export default function LegalLayout({ title, effectiveDate, children }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <Link to="/menu" className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red">
        <ArrowLeft className="h-4 w-4" /> Back to Chick's Pops
      </Link>

      <h1 className="text-3xl font-black text-brand-ink">{title}</h1>
      <p className="mt-1 text-sm text-brand-ink/50">Effective date: {effectiveDate} · Applies to Chick's Pops (the "Service")</p>

      <div className="mt-4 rounded-xl border border-status-amber/30 bg-status-amber-bg px-4 py-3 text-sm text-status-amber-text">
        <strong>Template notice:</strong> this page is a starting-point draft prepared for a Philippines-based food
        delivery business and is not legal advice. Have a licensed Philippine lawyer review and customize it — including
        the business details, DPO contact, and dispute-resolution clause — before you publish or rely on it.
      </div>

      <div className="prose-legal mt-8 space-y-6 text-sm leading-relaxed text-brand-ink/80">{children}</div>
    </div>
  )
}
