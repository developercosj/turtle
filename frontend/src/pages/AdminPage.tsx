import { useState, useEffect, useRef, type FormEvent } from 'react'
import { getProducts, createProduct, updateProduct, deleteProduct, uploadImage } from '../api/products'
import type { Product } from '../types'
import { CATEGORIES } from '../types'
import toast from 'react-hot-toast'

const EMPTY_FORM = {
  name: '', description: '', estimatedPrice: 0, imageUrl: '', emoji: '📦', category: '', tags: [] as string[], tagInput: ''
}

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [submitting, setSubmitting] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null)
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const fetchProducts = async () => {
    try {
      const data = await getProducts({ size: 100 })
      setProducts(data.content)
    } catch {
      toast.error('상품 목록을 불러오지 못했습니다.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchProducts() }, [])

  const openCreate = () => {
    setEditing(null)
    setForm(EMPTY_FORM)
    setShowForm(true)
  }

  const openEdit = (p: Product) => {
    setEditing(p)
    setForm({ ...EMPTY_FORM, name: p.name, description: p.description, estimatedPrice: p.estimatedPrice, imageUrl: p.imageUrl, emoji: p.emoji, category: p.category, tags: [...p.tags], tagInput: '' })
    setShowForm(true)
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const url = await uploadImage(file)
      setForm((f) => ({ ...f, imageUrl: url }))
      toast.success('이미지를 업로드했습니다.')
    } catch (err: any) {
      toast.error(err.response?.data?.message || '업로드에 실패했습니다.')
    } finally {
      setUploading(false)
    }
  }

  const addTag = () => {
    if (!form.tagInput.trim()) return
    if (form.tags.includes(form.tagInput.trim())) return
    setForm((f) => ({ ...f, tags: [...f.tags, f.tagInput.trim()], tagInput: '' }))
  }

  const removeTag = (tag: string) =>
    setForm((f) => ({ ...f, tags: f.tags.filter((t) => t !== tag) }))

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.category) {
      toast.error('상품명과 카테고리는 필수입니다.')
      return
    }
    setSubmitting(true)
    try {
      const data = { name: form.name, description: form.description, estimatedPrice: form.estimatedPrice, imageUrl: form.imageUrl, emoji: form.emoji, category: form.category, tags: form.tags }
      if (editing) {
        await updateProduct(editing.id, data)
        toast.success('상품을 수정했습니다.')
      } else {
        await createProduct(data)
        toast.success('상품을 등록했습니다.')
      }
      setShowForm(false)
      fetchProducts()
    } catch (err: any) {
      toast.error(err.response?.data?.message || '오류가 발생했습니다.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    try {
      await deleteProduct(deleteTarget.id)
      setProducts((p) => p.filter((prod) => prod.id !== deleteTarget.id))
      toast.success('상품을 삭제했습니다.')
      setDeleteTarget(null)
    } catch {
      toast.error('삭제에 실패했습니다.')
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">⚙️ 관리자 페이지</h1>
        <button onClick={openCreate} className="btn-primary">+ 상품 등록</button>
      </div>

      {/* Product Table */}
      {loading ? (
        <div className="text-center py-20 text-gray-400">불러오는 중...</div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left p-4 font-medium text-gray-600">상품</th>
                <th className="text-left p-4 font-medium text-gray-600 hidden sm:table-cell">카테고리</th>
                <th className="text-left p-4 font-medium text-gray-600 hidden md:table-cell">가격</th>
                <th className="text-left p-4 font-medium text-gray-600">좋아요</th>
                <th className="text-right p-4 font-medium text-gray-600">관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-xl flex-shrink-0 overflow-hidden">
                        {p.imageUrl ? <img src={p.imageUrl} alt="" className="w-full h-full object-cover rounded-lg" onError={(e) => { e.currentTarget.style.display = 'none' }} /> : p.emoji}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{p.name}</p>
                        <p className="text-gray-400 text-xs truncate max-w-xs">{p.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-gray-600 hidden sm:table-cell">{p.category}</td>
                  <td className="p-4 text-gray-600 hidden md:table-cell">{p.estimatedPrice > 0 ? `₩${p.estimatedPrice.toLocaleString()}` : '-'}</td>
                  <td className="p-4"><span className="text-primary-600 font-semibold">❤️ {p.likeCount}</span></td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEdit(p)} className="text-sm text-blue-600 hover:text-blue-800 font-medium">수정</button>
                      <button onClick={() => setDeleteTarget(p)} className="text-sm text-red-500 hover:text-red-700 font-medium">삭제</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {products.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <span className="text-3xl">📦</span>
              <p className="mt-2">등록된 상품이 없습니다.</p>
            </div>
          )}
        </div>
      )}

      {/* Product Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={(e) => e.target === e.currentTarget && setShowForm(false)}>
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-6">{editing ? '상품 수정' : '상품 등록'}</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">상품명 *</label>
                    <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="input-field" placeholder="상품명" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">카테고리 *</label>
                    <select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} className="input-field" required>
                      <option value="">선택</option>
                      {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">이모지</label>
                    <input value={form.emoji} onChange={(e) => setForm((f) => ({ ...f, emoji: e.target.value }))} className="input-field" placeholder="📦" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">예상 가격 (원)</label>
                    <input type="number" value={form.estimatedPrice || ''} onChange={(e) => setForm((f) => ({ ...f, estimatedPrice: Number(e.target.value) }))} className="input-field" placeholder="0" min={0} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">이미지 URL</label>
                    <input value={form.imageUrl} onChange={(e) => setForm((f) => ({ ...f, imageUrl: e.target.value }))} className="input-field" placeholder="https://..." />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">이미지 업로드</label>
                  <div className="flex gap-2">
                    <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                    <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading} className="btn-secondary text-sm">
                      {uploading ? '업로드 중...' : '파일 선택'}
                    </button>
                    {form.imageUrl && <span className="text-xs text-green-600 self-center">✓ 이미지 설정됨</span>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">설명</label>
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                    className="input-field resize-none"
                    rows={3}
                    placeholder="상품 설명을 입력하세요..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">뱃지 태그</label>
                  <div className="flex gap-2 mb-2">
                    <input
                      value={form.tagInput}
                      onChange={(e) => setForm((f) => ({ ...f, tagInput: e.target.value }))}
                      onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                      className="input-field"
                      placeholder="태그 입력 후 엔터"
                    />
                    <button type="button" onClick={addTag} className="btn-secondary whitespace-nowrap">추가</button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {form.tags.map((tag) => (
                      <span key={tag} className="bg-primary-100 text-primary-700 text-sm px-3 py-1 rounded-full flex items-center gap-1">
                        {tag}
                        <button type="button" onClick={() => removeTag(tag)} className="text-primary-400 hover:text-primary-700 font-bold">×</button>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowForm(false)} className="btn-secondary flex-1">취소</button>
                  <button type="submit" disabled={submitting} className="btn-primary flex-1">
                    {submitting ? '저장 중...' : editing ? '수정 완료' : '등록'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
            <h2 className="text-lg font-bold text-gray-900 mb-2">상품 삭제</h2>
            <p className="text-gray-600 mb-6">
              <span className="font-semibold">{deleteTarget.name}</span>을 삭제하시겠습니까?<br />
              <span className="text-sm text-red-500">연관된 좋아요와 댓글도 모두 삭제됩니다.</span>
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteTarget(null)} className="btn-secondary flex-1">취소</button>
              <button onClick={handleDelete} className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex-1">삭제</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
