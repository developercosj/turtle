import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getMyComments } from '../api/comments'
import type { Comment } from '../types'
import toast from 'react-hot-toast'

export default function MyPage() {
  const { user, logout } = useAuth()
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getMyComments()
      .then(setComments)
      .catch(() => toast.error('댓글 목록을 불러오지 못했습니다.'))
      .finally(() => setLoading(false))
  }, [])

  if (!user) return null

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Profile */}
      <div className="card p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-2xl font-bold">
            {user.nickname[0]}
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-gray-900">{user.nickname}</h1>
            <p className="text-gray-500 text-sm">{user.name} · {user.department} · {user.position}</p>
            <p className="text-gray-400 text-sm">{user.email}</p>
          </div>
          <button
            onClick={() => { logout(); window.location.href = '/login' }}
            className="text-sm text-gray-400 hover:text-gray-600"
          >
            로그아웃
          </button>
        </div>
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-100 text-center">
          <div>
            <p className="text-2xl font-bold text-gray-900">{comments.length}</p>
            <p className="text-sm text-gray-500">작성 댓글</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{user.age || '-'}</p>
            <p className="text-sm text-gray-500">나이</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{user.gender || '-'}</p>
            <p className="text-sm text-gray-500">성별</p>
          </div>
        </div>
      </div>

      {/* My Comments */}
      <div className="card p-6">
        <h2 className="font-semibold text-gray-900 mb-4">내가 작성한 의견</h2>
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="animate-pulse h-16 bg-gray-100 rounded-lg" />
            ))}
          </div>
        ) : comments.length === 0 ? (
          <div className="text-center py-10">
            <span className="text-3xl">💬</span>
            <p className="text-gray-400 mt-2 text-sm">아직 작성한 의견이 없습니다.</p>
            <Link to="/" className="btn-primary mt-4 inline-block text-sm">상품 보러 가기</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {comments.map((comment) => (
              <div key={comment.id} className="bg-gray-50 rounded-xl p-4">
                <p className="text-sm text-gray-700">{comment.content}</p>
                <p className="text-xs text-gray-400 mt-2">
                  {new Date(comment.createdAt).toLocaleDateString('ko-KR', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
