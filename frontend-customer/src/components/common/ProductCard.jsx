import { Link } from 'react-router'
import { Plus } from 'lucide-react'

export default function ProductCard({ product, onQuickAdd }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-brand-cream-dark bg-white transition hover:shadow-md">
      <Link to={`/product/${product.id}`} className="block">
        <div className="flex h-32 items-center justify-center bg-brand-cream text-5xl">{product.emoji}</div>
        <div className="p-4">
          <p className="font-bold text-brand-ink">{product.name}</p>
          <p className="mt-1 line-clamp-2 text-xs text-brand-ink/60">{product.description}</p>
        </div>
      </Link>
      <div className="flex items-center justify-between px-4 pb-4">
        <span className="text-lg font-extrabold text-brand-red">₱{product.price}</span>
        <button
          onClick={() => onQuickAdd(product)}
          aria-label={`Add ${product.name} to cart`}
          className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-red text-white transition hover:bg-brand-red-dark"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
