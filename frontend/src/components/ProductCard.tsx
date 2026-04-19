import { Link } from 'react-router-dom'
import type { Product } from '../types'
import LikeButton from './LikeButton'

interface Props {
  product: Product
  onLikeToggle?: (id: number, liked: boolean, count: number) => void
}

export default function ProductCard({ product, onLikeToggle }: Props) {
  return (
    <div className="card overflow-hidden flex flex-col">
      <Link to={`/products/${product.id}`} className="block">
        <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
                e.currentTarget.nextElementSibling?.classList.remove('hidden')
              }}
            />
          ) : null}
          <span className={`text-6xl ${product.imageUrl ? 'hidden' : ''}`}>{product.emoji}</span>
        </div>
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex flex-wrap gap-1 mb-2">
          {product.tags.map((tag) => (
            <span key={tag} className="text-xs bg-primary-50 text-primary-600 px-2 py-0.5 rounded-full font-medium">
              {tag}
            </span>
          ))}
          <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
            {product.category}
          </span>
        </div>

        <Link to={`/products/${product.id}`}>
          <h3 className="font-semibold text-gray-900 hover:text-primary-600 transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.description}</p>
        </Link>

        <div className="mt-auto pt-3 flex items-center justify-between">
          <span className="font-bold text-gray-900">
            {product.estimatedPrice > 0 ? `₩${product.estimatedPrice.toLocaleString()}` : '가격 미정'}
          </span>
          <LikeButton
            productId={product.id}
            liked={product.likedByMe}
            count={product.likeCount}
            onToggle={onLikeToggle}
          />
        </div>
      </div>
    </div>
  )
}
