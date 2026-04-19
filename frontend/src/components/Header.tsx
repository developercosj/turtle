import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Header() {
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🛍️</span>
          <span className="text-xl font-bold text-primary-600">터날</span>
          <span className="text-sm text-gray-500 hidden sm:block">| 사내 상품 선호도 투표</span>
        </Link>

        <nav className="flex items-center gap-3">
          {user ? (
            <>
              <Link to="/rankings" className="text-sm text-gray-600 hover:text-primary-600 transition-colors hidden sm:block">
                🏆 순위
              </Link>
              {isAdmin && (
                <Link to="/admin" className="text-sm bg-purple-100 text-purple-700 px-3 py-1 rounded-full hover:bg-purple-200 transition-colors font-medium">
                  ⚙️ 관리자
                </Link>
              )}
              <Link to="/my" className="text-sm text-gray-600 hover:text-primary-600 transition-colors">
                <span className="w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center font-semibold text-sm">
                  {user.nickname[0]}
                </span>
              </Link>
              <button onClick={handleLogout} className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                로그아웃
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary text-sm py-1.5 px-3">로그인</Link>
              <Link to="/signup" className="btn-primary text-sm py-1.5 px-3">회원가입</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
