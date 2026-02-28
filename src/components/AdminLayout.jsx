import { Link, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function AdminLayout() {
  const location = useLocation()
  const { user, logout } = useAuth()
  const isActive = (path) => location.pathname.startsWith(path)
  const activeClass = 'text-accent bg-accent/15 border-r-2 border-accent'

  return (
    <div className="flex min-h-screen bg-primary relative z-10">
      <aside className="w-64 bg-primary-secondary border-r border-border py-6 flex flex-col">
        <div className="flex items-center gap-1.5 px-6 pb-6 font-mono font-semibold text-slate-100 text-base">
          <span className="text-accent">{'<'}</span>
          <span>Admin Panel</span>
          <span className="text-accent">{'/>'}</span>
        </div>
        <nav className="flex flex-col gap-0.5 flex-1">
          <Link
            to="/admin"
            className={`px-6 py-3 font-medium transition-all ${
              isActive('/admin') && !location.pathname.includes('/yazi')
                ? activeClass
                : 'text-slate-400 hover:text-accent hover:bg-accent/15'
            }`}
          >
            Yazılar
          </Link>
          <Link
            to="/admin/yazi/yeni"
            className={`px-6 py-3 font-medium transition-all ${
              location.pathname === '/admin/yazi/yeni'
                ? activeClass
                : 'text-slate-400 hover:text-accent hover:bg-accent/15'
            }`}
          >
            Yeni Yazı
          </Link>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 px-6 py-2 text-sm text-slate-400 hover:text-accent border-t border-border pt-4"
          >
            Siteyi Görüntüle →
          </a>
          <div className="mt-auto pt-6 border-t border-border px-6 flex flex-col gap-2">
            {user?.photoURL && (
              <img src={user.photoURL} alt="" className="w-9 h-9 rounded-full object-cover" />
            )}
            <span className="text-xs text-slate-400 break-all">{user?.email}</span>
            <button
              type="button"
              onClick={logout}
              className="self-start px-3 py-1.5 text-sm font-medium rounded-lg border border-border bg-transparent text-slate-400 hover:border-red-400 hover:text-red-400 transition-all"
            >
              Çıkış Yap
            </button>
          </div>
        </nav>
      </aside>
      <main className="flex-1 p-8 overflow-x-auto">
        <Outlet />
      </main>
    </div>
  )
}
