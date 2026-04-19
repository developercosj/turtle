import { useState } from 'react'
import { toggleLike } from '../api/likes'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

interface Props {
  productId: number
  liked: boolean
  count: number
  onToggle?: (id: number, liked: boolean, count: number) => void
  size?: 'sm' | 'lg'
}

export default function LikeButton({ productId, liked: initialLiked, count: initialCount, onToggle, size = 'sm' }: Props) {
  const [liked, setLiked] = useState(initialLiked)
  const [count, setCount] = useState(initialCount)
  const [loading, setLoading] = useState(false)
  const { user } = useAuth()
  const navigate = useNavigate()

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!user) {
      toast.error('로그인이 필요합니다.')
      navigate('/login')
      return
    }
    if (loading) return
    setLoading(true)
    // Optimistic update
    const newLiked = !liked
    const newCount = newLiked ? count + 1 : count - 1
    setLiked(newLiked)
    setCount(newCount)
    try {
      const res = await toggleLike(productId)
      setLiked(res.liked)
      setCount(Number(res.likeCount))
      onToggle?.(productId, res.liked, Number(res.likeCount))
    } catch {
      setLiked(liked)
      setCount(count)
      toast.error('오류가 발생했습니다.')
    } finally {
      setLoading(false)
    }
  }

  if (size === 'lg') {
    return (
      <button
        onClick={handleClick}
        className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-lg transition-all ${
          liked
            ? 'bg-primary-500 text-white shadow-lg shadow-primary-200'
            : 'bg-gray-100 text-gray-700 hover:bg-primary-50 hover:text-primary-600'
        }`}
      >
        <span className="text-2xl">{liked ? '❤️' : '🤍'}</span>
        <span>{count}</span>
      </button>
    )
  }

  return (
    <button
      onClick={handleClick}
      className={`flex items-center gap-1 text-sm transition-all px-2 py-1 rounded-lg ${
        liked ? 'text-primary-500' : 'text-gray-400 hover:text-primary-400'
      }`}
    >
      <span>{liked ? '❤️' : '🤍'}</span>
      <span className="font-medium">{count}</span>
    </button>
  )
}
