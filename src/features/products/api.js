import { env } from '@/config/env'
import { http } from '@/lib/http'
import { mockProductsApi } from './mock'

const realProductsApi = {
  // params: { q, category, minPrice, maxPrice, sort } -> /products?q=...&category=...
  list: (params = {}) => http.get(`/products?${new URLSearchParams(params)}`),
  getById: (id) => http.get(`/products/${id}`),
}

export const productsApi = env.useMock ? mockProductsApi : realProductsApi
