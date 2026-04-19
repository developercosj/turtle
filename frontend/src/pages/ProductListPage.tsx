import { useState, useEffect, useCallback } from 'react'
import { getProducts } from '../api/products'
import type { ProductPage } from '../types'
import { CATEGORIES } from '../types'
import ProductCard from '../components/ProductCard'
import toast from 'react-hot-toast'

export default function ProductListPage() {
  const [data, setData] = useState<ProductPage | null>(null)
  const [category, setCategory] = useState('')
  const [keyword, setKeyword] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [sort, setSort] = useState<'newest' | 'popular'>('newest')
  const [page, setPage] = useState(0)
  const [loading, setLoading] = useState(false)

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    try {
      const result = await getProducts({ category: category || undefined, keyword: keyword || undefined, sort, page, size: 20 })
      setData(result)
    } catch {
      toast.error('상품 목록을 불러오지 못했습니다.')
    } finally {
      setLoading(false)
    }
  }, [category, keyword, sort, page])

  useEffect(() => { fetchProducts() }, [fetchProducts])

  const handleSearch = () => {
    setKeyword(searchInput)
    setPage(0)
  }

  const handleCategoryChange = (cat: string) => {
    setCategory(cat === category ? '' : cat)
    setPage(0)
  }

  const handleLikeToggle = (id: number, liked: boolean, count: number) => {
    setData((prev) =>
      prev ? {
        ...prev,
        content: prev.content.map((p) =>
          p.id === id ? { ...p, likedByMe: liked, likeCount: count } : p
        ),
      } : prev
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Search */}
      <div className="flex gap-2 mb-6">
        <input
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          placeholder="🔍 상품 검색..."
          className="input-field max-w-sm"
        />
        <button onClick={handleSearch} className="btn-primary px-5">검색</button>
        {keyword && (
          <button onClick={() => { setKeyword(''); setSearchInput(''); setPage(0) }} className="btn-secondary px-4">
            초기화
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => handleCategoryChange('')}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${!category ? 'bg-primary-500 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-300'}`}
        >
          전체
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${category === cat ? 'bg-primary-500 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-300'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Sort */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-gray-500">
          {data ? `총 ${data.totalElements}개의 상품` : ''}
          {keyword && <span className="ml-1 font-medium text-gray-700">"{keyword}" 검색 결과</span>}
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => { setSort('newest'); setPage(0) }}
            className={`text-sm px-3 py-1 rounded-lg transition-colors ${sort === 'newest' ? 'bg-gray-900 text-white' : 'text-gray-500 hover:text-gray-900'}`}
          >
            최신순
          </button>
          <button
            onClick={() => { setSort('popular'); setPage(0) }}
            className={`text-sm px-3 py-1 rounded-lg transition-colors ${sort === 'popular' ? 'bg-gray-900 text-white' : 'text-gray-500 hover:text-gray-900'}`}
          >
            인기순
          </button>
        </div>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="aspect-square bg-gray-200 rounded-t-xl" />
              <div className="p-4 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-200 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : data?.content.length === 0 ? (
        <div className="text-center py-20">
          <span className="text-5xl">🛒</span>
          <p className="text-gray-500 mt-3">상품이 없습니다.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {data?.content.map((product) => (
            <ProductCard key={product.id} product={product} onLikeToggle={handleLikeToggle} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {data && data.totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          <button onClick={() => setPage(p => p - 1)} disabled={page === 0} className="btn-secondary px-4 py-2 disabled:opacity-40">
            이전
          </button>
          {Array.from({ length: data.totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${i === page ? 'bg-primary-500 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-300'}`}
            >
              {i + 1}
            </button>
          ))}
          <button onClick={() => setPage(p => p + 1)} disabled={page >= data.totalPages - 1} className="btn-secondary px-4 py-2 disabled:opacity-40">
            다음
          </button>
        </div>
      )}
    </div>
  )
}
