import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function AdminLogin() {
  const { user, loading, loginWithGoogle } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/admin'

  useEffect(() => {
    if (!loading && user) {
      navigate(from, { replace: true })
    }
  }, [user, loading, navigate, from])

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle()
      navigate(from, { replace: true })
    } catch (err) {
      console.error('Giriş hatası:', err)
      alert('Google ile giriş yapılırken bir hata oluştu. Lütfen tekrar deneyin.')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-primary p-8">
        <div className="w-full max-w-md p-10 bg-primary-secondary border border-border rounded-2xl text-center">
          <p className="text-slate-400">Yükleniyor...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary p-8">
      <div className="w-full max-w-md p-10 bg-primary-secondary border border-border rounded-2xl text-center">
        <div className="flex items-center justify-center gap-1.5 mb-4">
          <span className="text-accent font-mono">{'<'}</span>
          <h1 className="text-2xl font-bold">Admin Girişi</h1>
          <span className="text-accent font-mono">{'/>'}</span>
        </div>
        <p className="text-slate-400 text-[0.95rem] mb-8 leading-relaxed">
          Admin paneline erişmek için Google hesabınızla giriş yapın.
        </p>
        <button
          type="button"
          className="inline-flex items-center justify-center gap-3 w-full py-4 px-6 text-base font-semibold rounded-xl border border-border bg-primary-card text-slate-100 hover:border-accent hover:bg-accent/15 transition-all"
          onClick={handleGoogleLogin}
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Google ile Giriş Yap
        </button>
      </div>
    </div>
  )
}
