import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signup } from '../api/auth'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

export default function SignupPage() {
  const [form, setForm] = useState({
    email: '', password: '', confirmPassword: '',
    name: '', department: '', gender: '', age: '', position: '', nickname: ''
  })
  const [loading, setLoading] = useState(false)
  const { login: authLogin } = useAuth()
  const navigate = useNavigate()

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (form.password !== form.confirmPassword) {
      toast.error('비밀번호가 일치하지 않습니다.')
      return
    }
    setLoading(true)
    try {
      const res = await signup({
        email: form.email,
        password: form.password,
        name: form.name,
        department: form.department,
        gender: form.gender,
        age: Number(form.age) || 0,
        position: form.position,
        nickname: form.nickname,
      })
      authLogin(res.token, res.user)
      toast.success('회원가입이 완료됐습니다! 🎉')
      navigate('/')
    } catch (err: any) {
      toast.error(err.response?.data?.message || '회원가입에 실패했습니다.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <span className="text-5xl">🛍️</span>
          <h1 className="text-2xl font-bold text-gray-900 mt-3">회원가입</h1>
        </div>

        <form onSubmit={handleSubmit} className="card p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">이메일 *</label>
              <input type="email" value={form.email} onChange={set('email')} className="input-field" placeholder="company@example.com" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">비밀번호 *</label>
              <input type="password" value={form.password} onChange={set('password')} className="input-field" placeholder="••••••••" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">비밀번호 확인 *</label>
              <input type="password" value={form.confirmPassword} onChange={set('confirmPassword')} className="input-field" placeholder="••••••••" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">이름 *</label>
              <input type="text" value={form.name} onChange={set('name')} className="input-field" placeholder="홍길동" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">닉네임 *</label>
              <input type="text" value={form.nickname} onChange={set('nickname')} className="input-field" placeholder="닉네임" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">부서</label>
              <input type="text" value={form.department} onChange={set('department')} className="input-field" placeholder="개발팀" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">직급</label>
              <input type="text" value={form.position} onChange={set('position')} className="input-field" placeholder="사원" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">성별</label>
              <select value={form.gender} onChange={set('gender')} className="input-field">
                <option value="">선택</option>
                <option value="남성">남성</option>
                <option value="여성">여성</option>
                <option value="기타">기타</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">나이</label>
              <input type="number" value={form.age} onChange={set('age')} className="input-field" placeholder="25" min={0} max={100} />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full py-2.5">
            {loading ? '가입 중...' : '회원가입'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          이미 계정이 있으신가요?{' '}
          <Link to="/login" className="text-primary-600 hover:underline font-medium">로그인</Link>
        </p>
      </div>
    </div>
  )
}
