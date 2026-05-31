
import type { CartItem } from '../types/index'

const STORAGE_KEY = 'solepath-cart'

// ── Read ─────────────────────────────────────────────
function readCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as CartItem[]) : []
  } catch {
    return []
  }
}

// ── Write ─────────────────────────────────────────────
function writeCart(items: CartItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    window.dispatchEvent(new Event('cart-updated'))
  } catch {
    // localStorage not available
  }
}

// ── Get all items ─────────────────────────────────────
export function getCart(): CartItem[] {
  return readCart()
}

// ── Add item ──────────────────────────────────────────
export function addToCart(item: Omit<CartItem, 'quantity'> & { quantity?: number }): void {
  const cart = readCart()
  const qty = item.quantity ?? 1

  const existing = cart.find(
    c => c.product_id === item.product_id && c.product_size === item.product_size
  )

  if (existing) {
    existing.quantity += qty
  } else {
    cart.push({ ...item, quantity: qty })
  }

  writeCart(cart)
}

// ── Update quantity ───────────────────────────────────
export function updateQuantity(product_id: number, product_size: string, quantity: number): void {
  const cart = readCart()

  if (quantity <= 0) {
    removeFromCart(product_id, product_size)
    return
  }

  const item = cart.find(
    c => c.product_id === product_id && c.product_size === product_size
  )

  if (item) {
    item.quantity = quantity
    writeCart(cart)
  }
}

// ── Remove item ───────────────────────────────────────
export function removeFromCart(product_id: number, product_size: string): void {
  const cart = readCart().filter(
    c => !(c.product_id === product_id && c.product_size === product_size)
  )
  writeCart(cart)
}

// ── Clear cart ────────────────────────────────────────
export function clearCart(): void {
  writeCart([])
}

// ── Total items (quantity sum) ────────────────────────
export function getCartCount(): number {
  return readCart().reduce((sum, item) => sum + item.quantity, 0)
}

// ── Total price ───────────────────────────────────────
export function getCartTotal(): number {
  return readCart().reduce((sum, item) => sum + item.product_price * item.quantity, 0)
}