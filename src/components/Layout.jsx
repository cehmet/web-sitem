import { Link } from 'react-router-dom'

export default function Layout({ children }) {
  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-primary/90 backdrop-blur-xl border-b border-border shadow-[0_1px_0_rgba(34,211,238,0.03)]">
        <div className="max-w-3xl mx-auto px-6 py-5 flex justify-between items-center">
          <Link
            to="/"
            className="font-mono font-semibold text-lg text-slate-100 tracking-tight hover:text-accent hover:-translate-y-0.5 transition-all duration-200"
          >
            <span className="text-accent">{'<'}</span>DevBlog<span className="text-accent">{'/>'}</span>
          </Link>
          <nav className="flex gap-8">
            <Link to="/" className="font-medium text-sm text-slate-400 hover:text-accent transition-colors">
              Ana Sayfa
            </Link>
            <Link to="/projelerim" className="font-medium text-sm text-slate-400 hover:text-accent transition-colors">
              Projelerim
            </Link>
            <Link to="/egitimlerim" className="font-medium text-sm text-slate-400 hover:text-accent transition-colors">
              Eğitimlerim
            </Link>
            <Link to="/hakkimda" className="font-medium text-sm text-slate-400 hover:text-accent transition-colors">
              Hakkımda
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-10 pb-20">
        {children}
      </main>

      <footer className="border-t border-border py-10 text-center bg-primary-secondary/50">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-slate-400 text-sm">© 2025 DevBlog — Yazılım geliştiriciler için</p>
          <p className="mt-2 text-slate-500 text-xs">React ile yapıldı 💙</p>
        </div>
      </footer>
    </div>
  )
}
