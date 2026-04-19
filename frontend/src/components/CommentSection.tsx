import { useState } from 'react'
import type { Comment } from '../types'
import { addComment, deleteComment } from '../api/comments'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

interface CommentItemProps {
  comment: Comment
  productId: number
  onDelete: (id: number) => void
  onReplyAdded: (comment: Comment) => void
  depth?: number
}

function CommentItem({ comment, productId, onDelete, onReplyAdded, depth = 0 }: CommentItemProps) {
  const { user } = useAuth()
  const [replyOpen, setReplyOpen] = useState(false)
  const [replyText, setReplyText] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleReply = async () => {
    if (!replyText.trim()) return
    setSubmitting(true)
    try {
      const newComment = await addComment(productId, replyText, comment.id)
      onReplyAdded(newComment)
      setReplyText('')
      setReplyOpen(false)
      toast.success('댓글을 등록했습니다.')
    } catch {
      toast.error('댓글 등록에 실패했습니다.')
    } finally {
      setSubmitting(false)
    }
  }

  const formatDate = (iso: string) => {
    return new Date(iso).toLocaleDateString('ko-KR', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className={`${depth > 0 ? 'ml-8 border-l-2 border-gray-100 pl-4' : ''}`}>
      <div className="flex gap-3 py-3">
        <div className="w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
          {comment.authorNickname[0]}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-sm text-gray-900">{comment.authorNickname}</span>
            <span className="text-xs text-gray-400">{comment.authorDepartment}</span>
            <span className="text-xs text-gray-400">{formatDate(comment.createdAt)}</span>
          </div>
          <p className="text-sm text-gray-700 mt-1 leading-relaxed">{comment.content}</p>
          <div className="flex gap-3 mt-1">
            {depth === 0 && user && (
              <button onClick={() => setReplyOpen(!replyOpen)} className="text-xs text-gray-400 hover:text-primary-500 transition-colors">
                답글
              </button>
            )}
            {comment.isOwner && (
              <button onClick={() => onDelete(comment.id)} className="text-xs text-red-400 hover:text-red-600 transition-colors">
                삭제
              </button>
            )}
          </div>
          {replyOpen && (
            <div className="mt-2 flex gap-2">
              <input
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="답글을 입력하세요..."
                className="input-field text-sm py-1.5"
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleReply()}
              />
              <button onClick={handleReply} disabled={submitting} className="btn-primary text-sm py-1.5 px-3 whitespace-nowrap">
                등록
              </button>
            </div>
          )}
        </div>
      </div>
      {comment.replies.map((reply) => (
        <CommentItem
          key={reply.id}
          comment={reply}
          productId={productId}
          onDelete={onDelete}
          onReplyAdded={onReplyAdded}
          depth={1}
        />
      ))}
    </div>
  )
}

interface Props {
  productId: number
  comments: Comment[]
  onCommentChange: (comments: Comment[]) => void
}

export default function CommentSection({ productId, comments, onCommentChange }: Props) {
  const { user } = useAuth()
  const [text, setText] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async () => {
    if (!text.trim()) return
    setSubmitting(true)
    try {
      const newComment = await addComment(productId, text)
      onCommentChange([...comments, newComment])
      setText('')
      toast.success('의견을 등록했습니다.')
    } catch {
      toast.error('등록에 실패했습니다.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (commentId: number) => {
    if (!confirm('댓글을 삭제하시겠습니까?')) return
    try {
      await deleteComment(productId, commentId)
      onCommentChange(
        comments
          .filter((c) => c.id !== commentId)
          .map((c) => ({ ...c, replies: c.replies.filter((r) => r.id !== commentId) }))
      )
      toast.success('댓글을 삭제했습니다.')
    } catch {
      toast.error('삭제에 실패했습니다.')
    }
  }

  return (
    <div>
      <h3 className="font-semibold text-gray-900 mb-4">의견 {comments.length}개</h3>

      {user && (
        <div className="flex gap-3 mb-6">
          <div className="w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
            {user.nickname[0]}
          </div>
          <div className="flex-1 flex gap-2">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="이 상품에 대한 의견을 남겨주세요..."
              className="input-field"
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSubmit()}
            />
            <button onClick={handleSubmit} disabled={submitting || !text.trim()} className="btn-primary whitespace-nowrap">
              등록
            </button>
          </div>
        </div>
      )}

      {comments.length === 0 ? (
        <div className="text-center py-8 text-gray-400">
          <span className="text-3xl">💬</span>
          <p className="mt-2 text-sm">첫 의견을 남겨보세요!</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-50">
          {comments.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              productId={productId}
              onDelete={handleDelete}
              onReplyAdded={(reply) => {
                onCommentChange(
                  comments.map((c) =>
                    c.id === reply.id ? { ...c, replies: [...c.replies.filter(r => r.id !== reply.id)] }
                    : c.replies.some(r => r.id === reply.id) ? c
                    : { ...c, replies: c.id === comment.id ? [...c.replies, reply] : c.replies }
                  )
                )
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
