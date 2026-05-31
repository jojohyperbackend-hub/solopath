
import type { Product, ApiResponse } from '../lib/types/index'
import { products as dummyProducts } from '../lib/data/products'

// ── Filters ──────────────────────────────────────────
export interface ProductFilters {
  category?: string
  size?: string
  minPrice?: number
  maxPrice?: number
}

// ── Get all products (with optional filters) ──────────
export function getProducts(filters?: ProductFilters): ApiResponse<Product[]> {
  try {
    let result = [...dummyProducts]

    if (filters?.category) {
      result = result.filter(
        p => p.product_category.toLowerCase() === filters.category!.toLowerCase()
      )
    }

    if (filters?.size) {
      result = result.filter(
        p => p.product_size === filters.size
      )
    }

    if (filters?.minPrice !== undefined) {
      result = result.filter(p => p.product_price >= filters.minPrice!)
    }

    if (filters?.maxPrice !== undefined) {
      result = result.filter(p => p.product_price <= filters.maxPrice!)
    }

    return { data: result, error: null }
  } catch (err) {
    return { data: null, error: 'Gagal mengambil data produk.' }
  }
}

// ── Get single product by id ──────────────────────────
export function getProductById(id: number): ApiResponse<Product> {
  try {
    const product = dummyProducts.find(p => p.id === id) ?? null

    if (!product) {
      return { data: null, error: 'Produk tidak ditemukan.' }
    }

    return { data: product, error: null }
  } catch (err) {
    return { data: null, error: 'Gagal mengambil data produk.' }
  }
}

// ── Get all unique categories ─────────────────────────
export function getCategories(): ApiResponse<string[]> {
  try {
    const categories = [...new Set(dummyProducts.map(p => p.product_category))]
    return { data: categories, error: null }
  } catch (err) {
    return { data: null, error: 'Gagal mengambil kategori.' }
  }
}

// ── Get all unique sizes ──────────────────────────────
export function getSizes(): ApiResponse<string[]> {
  try {
    const sizes = [...new Set(dummyProducts.map(p => p.product_size))].sort(
      (a, b) => Number(a) - Number(b)
    )
    return { data: sizes, error: null }
  } catch (err) {
    return { data: null, error: 'Gagal mengambil ukuran.' }
  }
}

// ── Get price range ───────────────────────────────────
export function getPriceRange(): ApiResponse<{ min: number; max: number }> {
  try {
    const prices = dummyProducts.map(p => p.product_price)
    return {
      data: {
        min: Math.min(...prices),
        max: Math.max(...prices),
      },
      error: null,
    }
  } catch (err) {
    return { data: null, error: 'Gagal mengambil range harga.' }
  }
}