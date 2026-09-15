import { createContext, useContext, useEffect, useState, useMemo } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'cp_cart'

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  function addItem(item) {
    // item: { productId, name, price, sauce, extras: [{name, price}], quantity }
    setItems((list) => {
      // Same product + same sauce + same extras = bump quantity instead of duplicating a row.
      const key = (i) => `${i.productId}-${i.sauce}-${(i.extras || []).map((e) => e.name).sort().join(',')}`
      const existingIdx = list.findIndex((i) => key(i) === key(item))
      if (existingIdx > -1) {
        const next = [...list]
        next[existingIdx] = { ...next[existingIdx], quantity: next[existingIdx].quantity + item.quantity }
        return next
      }
      return [...list, { ...item, cartId: Date.now() }]
    })
  }

  function updateQuantity(cartId, quantity) {
    if (quantity <= 0) {
      removeItem(cartId)
      return
    }
    setItems((list) => list.map((i) => (i.cartId === cartId ? { ...i, quantity } : i)))
  }

  function removeItem(cartId) {
    setItems((list) => list.filter((i) => i.cartId !== cartId))
  }

  function clearCart() {
    setItems([])
  }

  const itemLineTotal = (item) => {
    const extrasTotal = (item.extras || []).reduce((sum, e) => sum + e.price, 0)
    return (item.price + extrasTotal) * item.quantity
  }

  const subtotal = useMemo(() => items.reduce((sum, i) => sum + itemLineTotal(i), 0), [items])
  const itemCount = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items])

  return (
    <CartContext.Provider
      value={{ items, addItem, updateQuantity, removeItem, clearCart, subtotal, itemCount, itemLineTotal }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
