import client from './client'
import type { Comment } from '../types'

export const getComments = (productId: number) =>
  client.get<Comment[]>(`/products/${productId}/comments`).then((r) => r.data)

export const addComment = (productId: number, content: string, parentId?: number) =>
  client.post<Comment>(`/products/${productId}/comments`, { content, parentId }).then((r) => r.data)

export const deleteComment = (productId: number, commentId: number) =>
  client.delete(`/products/${productId}/comments/${commentId}`)

export const getMyComments = () =>
  client.get<Comment[]>('/my/comments').then((r) => r.data)
