import client from './client'

export const toggleLike = (productId: number) =>
  client.post<{ liked: boolean; likeCount: number }>(`/products/${productId}/likes`).then((r) => r.data)
