import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import ProductCard from '../components/common/ProductCard.jsx'
import { useCart } from '../context/CartContext.jsx'
import { catalogApi } from '../api/client.js'
import { mockProducts, flavorFilters } from '../data/mockData.js'

export default function Menu() {
  const [products, setProducts] = useState(mockProducts)
  const [searchParams] = useSearchParams()
  const [flavor, setFlavor] = useState('All Flavors')
  const { addItem } = useCart()
  const [toast, setToast] = useState('')

  const categoryParam = searchParams.get('category')
  const searchParam = searchParams.get('search')?.toLowerCase() || ''

  useEffect(() => {
    catalogApi
      .products()
      .then((res) => setProducts(res.data))
      .catch(() => {})
  }, [])

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = !categoryParam || p.category === categoryParam
      const matchesFlavor = flavor === 'All Flavors' || p.flavor === flavor
      const matchesSearch = !searchParam || p.name.toLowerCase().includes(searchParam)
      return matchesCategory && matchesFlavor && matchesSearch
    })
  }, [products, categoryParam, flavor, searchParam])

  function quickAdd(product) {
    addItem({ productId: product.id, name: product.name, price: product.price, sauce: 'Honey Mustard', extras: [], quantity: 1 })
    setToast(`${product.name} added to basket`)
    setTimeout(() => setToast(''), 2000)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      {!categoryParam && !searchParam && (
        <div className="relative mb-8 overflow-hidden rounded-3xl bg-brand-red p-8 text-white sm:p-10">
          <span className="mb-3 inline-block rounded-full bg-brand-yellow px-3 py-1 text-xs font-bold text-brand-red-deep">CRISPY DEALS</span>
          <h1 className="max-w-md text-3xl font-black leading-tight sm:text-4xl">
            GET THE <span className="text-brand-yellow">ULTIMATE</span> POP!
          </h1>
          <p className="mt-3 max-w-sm text-sm text-white/85">
            Experience the crunch like never before. 100% premium chicken, seasoned to perfection.
          </p>
          <a
            href="#meals"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand-yellow px-5 py-2.5 text-sm font-bold text-brand-red-deep hover:bg-brand-yellow-dark"
          >
            Order Now →
          </a>
        </div>
      )}

      <div className="mb-6 flex flex-wrap gap-2">
        {flavorFilters.map((f) => (
          <button
            key={f}
            onClick={() => setFlavor(f)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              flavor === f ? 'bg-brand-red text-white shadow' : 'bg-brand-cream text-brand-ink/70 hover:bg-brand-cream-dark'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div id="meals" className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-brand-ink">{categoryParam || 'Meals'}</h2>
        <span className="text-sm text-brand-ink/50">{filtered.length} items</span>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} onQuickAdd={quickAdd} />
        ))}
        {filtered.length === 0 && <p className="col-span-full py-10 text-center text-brand-ink/50">No items match your search.</p>}
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2 rounded-lg bg-brand-ink px-4 py-2.5 text-sm font-medium text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  )
}
