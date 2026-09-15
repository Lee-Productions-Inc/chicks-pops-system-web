import { Minus, Plus, Trash2 } from 'lucide-react'
import { useCart } from '../../context/CartContext.jsx'

export default function CartItem({ item }) {
  const { updateQuantity, removeItem, itemLineTotal } = useCart()
  const extrasLabel = (item.extras || []).map((e) => e.name).join(', ')

  return (
    <div className="flex items-center gap-4 border-b border-brand-cream-dark py-4 last:border-0">
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-cream text-2xl">🍗</span>

      <div className="min-w-0 flex-1">
        <p className="truncate font-bold text-brand-ink">{item.name}</p>
        <p className="truncate text-xs text-brand-ink/50">
          Sauce: {item.sauce}
          {extrasLabel && ` · +${extrasLabel}`}
        </p>
      </div>

      <div className="flex items-center gap-2 rounded-lg border border-brand-cream-dark px-2 py-1">
        <button onClick={() => updateQuantity(item.cartId, item.quantity - 1)} aria-label="Decrease quantity">
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="w-5 text-center text-sm font-semibold">{item.quantity}</span>
        <button onClick={() => updateQuantity(item.cartId, item.quantity + 1)} aria-label="Increase quantity">
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>

      <span className="w-14 shrink-0 text-right font-bold text-brand-ink">₱{itemLineTotal(item)}</span>

      <button onClick={() => removeItem(item.cartId)} aria-label={`Remove ${item.name}`} className="shrink-0 text-brand-ink/30 hover:text-brand-red">
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  )
}
