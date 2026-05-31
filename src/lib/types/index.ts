
// Product
export interface Product {
  id: number
  product_name: string
  product_price: number
  product_size: string
  product_category: string
}

// Order
export type OrderStatus = 'pending' | 'shipped' | 'done'

export interface Order {
  id: number
  order_id: string
  order_status: OrderStatus
  order_quantity: number
  customer_name: string
  customer_email: string
  customer_address: string
  created_at: string
}

export interface OrderItem extends Product, Order {}

// Cart
export interface CartItem {
  product_id: number
  product_name: string
  product_price: number
  product_size: string
  product_category: string
  quantity: number
}

// Checkout form
export interface CheckoutForm {
  customer_name: string
  customer_email: string
  customer_address: string
}

// API response wrapper
export interface ApiResponse<T> {
  data: T | null
  error: string | null
}