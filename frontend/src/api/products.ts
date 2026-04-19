import client from './client'
import type { Product, ProductPage } from '../types'

export interface ProductQuery {
  category?: string
  keyword?: string
  sort?: 'newest' | 'popular'
  page?: number
  size?: number
}

export interface ProductData {
  name: string
  description: string
  estimatedPrice: number
  imageUrl: string
  emoji: string
  category: string
  tags: string[]
}

export const getProducts = (query: ProductQuery = {}) =>
  client.get<ProductPage>('/products', { params: query }).then((r) => r.data)

export const getProduct = (id: number) =>
  client.get<Product>(`/products/${id}`).then((r) => r.data)

export const getRankings = (limit = 10) =>
  client.get<Product[]>('/rankings', { params: { limit } }).then((r) => r.data)

export const createProduct = (data: ProductData) =>
  client.post<Product>('/admin/products', data).then((r) => r.data)

export const updateProduct = (id: number, data: ProductData) =>
  client.put<Product>(`/admin/products/${id}`, data).then((r) => r.data)

export const deleteProduct = (id: number) =>
  client.delete(`/admin/products/${id}`)

export const uploadImage = (file: File) => {
  const form = new FormData()
  form.append('file', file)
  return client.post<{ url: string }>('/images/upload', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }).then((r) => r.data.url)
}
