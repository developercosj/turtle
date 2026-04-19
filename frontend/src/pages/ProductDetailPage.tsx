import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getProduct } from '../api/products'
import { getComments } from '../api/comments'
import type { Product, Comment } from '../types'
import LikeButton from '../components/LikeButton'
import CommentSection from '../components/CommentSection'
import toast from 'react-hot-toast'

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [product, setProduct] = useState<Product | null>(null)
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    Promise.all([
      getProduct(Number(id)),
      getComments(Number(id)),
    ])
      .then(([prod, comms]) => {
        setProduct(prod)
        setComments(comms)
      })
      .catch(() => toast.error('상품 정보를 불러오지 못했습니다.'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10 animate-pulse">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="aspect-square bg-gray-200 rounded-2xl" />
          <div className="space-y-4">
            <div className="h-8 bg-gray-200 rounded w-3/4" />
            <div className="h-4 bg-gray-200 rounded w-full" />
            <div className="h-4 bg-gray-200 rounded w-2/3" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <span className="text-5xl">😕</span>
        <p className="text-gray-500 mt-3">상품을 찾을 수 없습니다.</p>
        <Link to="/" className="btn-primary mt-4 inline-block">목록으로</Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/" className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1 mb-6">
        ← 목록으로
      </Link>

      <div className="grid md:grid-cols-2 gap-8 mb-10">
        {/* Image */}
        <div className="aspect-square bg-gray-100 rounded-2xl flex items-center justify-center overflow-hidden">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover rounded-2xl"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
                e.currentTarget.nextElementSibling?.classList.remove('hidden')
              }}
            />
          ) : null}
          <span className={`text-8xl ${product.imageUrl ? 'hidden' : ''}`}>{product.emoji}</span>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="text-sm bg-gray-100 text-gray-600 px-3 py-1 rounded-full">{product.category}</span>
            {product.tags.map((tag) => (
              <span key={tag} className="text-sm bg-primary-50 text-primary-600 px-3 py-1 rounded-full font-medium">
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-3">{product.name}</h1>
          <p className="text-gray-600 leading-relaxed flex-1">{product.description}</p>

          <div className="mt-6 pt-6 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">예상 가격</p>
                <p className="text-2xl font-bold text-gray-900">
                  {product.estimatedPrice > 0 ? `₩${product.estimatedPrice.toLocaleString()}` : '가격 미정'}
                </p>
              </div>
              <LikeButton
                productId={product.id}
                liked={product.likedByMe}
                count={product.likeCount}
                size="lg"
                onToggle={(_, liked, count) => setProduct((p) => p ? { ...p, likedByMe: liked, likeCount: count } : p)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Comments */}
      <div className="card p-6">
        <CommentSection
          productId={product.id}
          comments={comments}
          onCommentChange={setComments}
        />
      </div>
    </div>
  )
}
