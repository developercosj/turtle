import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getRankings } from '../api/products'
import type { Product } from '../types'
import LikeButton from '../components/LikeButton'
import toast from 'react-hot-toast'

export default function RankingsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getRankings(20)
      .then(setProducts)
      .catch(() => toast.error('순위를 불러오지 못했습니다.'))
      .finally(() => setLoading(false))
  }, [])

  const medals = ['🥇', '🥈', '🥉']

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">🏆 실시간 인기 순위</h1>
        <p className="text-gray-500 mt-1 text-sm">좋아요 수 기준 실시간 순위</p>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="card p-4 animate-pulse flex gap-4">
              <div className="w-16 h-16 bg-gray-200 rounded-xl flex-shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-1/2" />
                <div className="h-3 bg-gray-200 rounded w-1/3" />
              </div>
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20">
          <span className="text-5xl">📭</span>
          <p className="text-gray-500 mt-3">아직 상품이 없습니다.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {products.map((product, index) => (
            <Link
              key={product.id}
              to={`/products/${product.id}`}
              className="card p-4 flex items-center gap-4 hover:border-primary-200 transition-colors"
            >
              <div className="text-2xl font-bold w-10 text-center flex-shrink-0">
                {index < 3 ? medals[index] : <span className="text-gray-400 text-lg">#{index + 1}</span>}
              </div>
              <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0">
                {product.imageUrl ? (
                  <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover rounded-xl" onError={(e) => { e.currentTarget.style.display = 'none' }} />
                ) : (
                  <span className="text-3xl">{product.emoji}</span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 truncate">{product.name}</p>
                <p className="text-sm text-gray-500">{product.category}</p>
                <div className="flex gap-1 mt-1 flex-wrap">
                  {product.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-primary-50 text-primary-600 px-2 py-0.5 rounded-full">{tag}</span>
                  ))}
                </div>
              </div>
              <div onClick={(e) => e.preventDefault()}>
                <LikeButton
                  productId={product.id}
                  liked={product.likedByMe}
                  count={product.likeCount}
                  onToggle={(id, liked, count) => {
                    setProducts((prev) => prev.map((p) => p.id === id ? { ...p, likedByMe: liked, likeCount: count } : p))
                  }}
                />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
