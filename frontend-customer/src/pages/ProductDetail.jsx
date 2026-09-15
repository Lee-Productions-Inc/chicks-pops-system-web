import { useEffect, useMemo, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router'
import { ArrowLeft, Star, Minus, Plus } from 'lucide-react'
import { catalogApi } from '../api/client.js'
import { useCart } from '../context/CartContext.jsx'
import { mockProducts, sauceOptions, extraOptions } from '../data/mockData.js'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()

  const [product, setProduct] = useState(() => mockProducts.find((p) => p.id === id) || mockProducts[0])
  const [sauce, setSauce] = useState(sauceOptions[0])
  const [selectedExtras, setSelectedExtras] = useState([])
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    catalogApi
      .product(id)
      .then((res) => setProduct(res.data))
      .catch(() => {
        const fallback = mockProducts.find((p) => p.id === id)
        if (fallback) setProduct(fallback)
      })
    setSauce(sauceOptions[0])
    setSelectedExtras([])
    setQuantity(1)
  }, [id])

  function toggleExtra(extra) {
    setSelectedExtras((list) =>
      list.some((e) => e.name === extra.name) ? list.filter((e) => e.name !== extra.name) : [...list, extra],
    )
  }

  const total = useMemo(() => {
    const extrasTotal = selectedExtras.reduce((sum, e) => sum + e.price, 0)
    return (product.price + extrasTotal) * quantity
  }, [product, selectedExtras, quantity])

  function handleAddToCart() {
    addItem({ productId: product.id, name: product.name, price: product.price, sauce, extras: selectedExtras, quantity })
    navigate('/cart')
  }

  if (!product) return null

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <Link to="/menu" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red">
        <ArrowLeft className="h-4 w-4" /> Back to Menu
      </Link>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="flex aspect-square items-center justify-center rounded-2xl bg-brand-cream text-8xl">{product.emoji}</div>

        <div>
          <h1 className="text-2xl font-black text-brand-ink sm:text-3xl">{product.name}</h1>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-lg font-extrabold text-brand-red">₱{product.price}</span>
            <span className="flex items-center gap-1 text-sm text-brand-ink/60">
              <Star className="h-4 w-4 fill-brand-yellow text-brand-yellow" />
              {product.rating} ({(product.reviews / 1000).toFixed(1)}k Reviews)
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-brand-ink/70">{product.description}</p>

          <div className="mt-6">
            <p className="mb-2 text-sm font-bold text-brand-ink">
              Pick Your Sauce <span className="font-normal text-brand-ink/40">(Choose One)</span>
            </p>
            <div className="space-y-2">
              {sauceOptions.map((s) => (
                <label
                  key={s}
                  className={`flex cursor-pointer items-center justify-between rounded-lg border px-4 py-3 text-sm ${
                    sauce === s ? 'border-brand-red bg-status-red-bg/40' : 'border-brand-cream-dark bg-brand-cream/40'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <input type="radio" name="sauce" checked={sauce === s} onChange={() => setSauce(s)} className="h-4 w-4 accent-brand-red" />
                    {s}
                  </span>
                  <span className="text-xs font-semibold text-brand-ink/50">Free</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-2 text-sm font-bold text-brand-ink">
              Add Some Extras <span className="font-normal text-brand-ink/40">(Optional)</span>
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {extraOptions.map((extra) => (
                <label
                  key={extra.name}
                  className={`flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2.5 text-sm ${
                    selectedExtras.some((e) => e.name === extra.name) ? 'border-brand-red bg-status-red-bg/40' : 'border-brand-cream-dark'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedExtras.some((e) => e.name === extra.name)}
                      onChange={() => toggleExtra(extra)}
                      className="h-4 w-4 accent-brand-red"
                    />
                    {extra.name}
                  </span>
                  <span className="text-xs font-semibold text-brand-ink/50">{extra.price}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center gap-3 rounded-lg border border-brand-cream-dark px-3 py-2">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-5 text-center font-semibold">{quantity}</span>
              <button onClick={() => setQuantity((q) => q + 1)} aria-label="Increase quantity">
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-brand-red py-3 text-sm font-bold text-white shadow-md hover:bg-brand-red-dark"
            >
              ADD TO CART — ₱{total}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
