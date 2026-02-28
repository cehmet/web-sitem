import { Link } from 'react-router-dom'
import { usePosts } from '../../context/PostsContext'

export default function AdminDashboard() {
  const { posts, deletePost } = usePosts()

  const handleDelete = (e, id, title) => {
    e.preventDefault()
    if (window.confirm(`"${title}" yazısını silmek istediğinize emin misiniz?`)) {
      deletePost(id)
    }
  }

  return (
    <div className="max-w-[900px]">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-extrabold tracking-tight">Yazılar</h1>
        <Link
          to="/admin/yazi/yeni"
          className="inline-flex px-5 py-2.5 text-sm font-semibold rounded-xl bg-gradient-to-r from-cyan-400 to-violet-400 text-primary border-0"
        >
          + Yeni Yazı
        </Link>
      </header>

      <div className="bg-primary-card border border-border rounded-2xl overflow-hidden shadow-lg">
        {posts.length === 0 ? (
          <p className="text-slate-400 py-16 text-center text-base">Henüz yazı yok. İlk yazınızı ekleyin.</p>
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-400 bg-black/20">
                  Başlık
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-400 bg-black/20">
                  Kategori
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-400 bg-black/20">
                  Tarih
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-400 bg-black/20"></th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id} className="border-b border-border last:border-b-0 hover:bg-accent/10 transition-colors">
                  <td className="px-6 py-4">
                    <Link
                      to={`/admin/yazi/${post.id}`}
                      className="font-semibold text-slate-100 hover:text-accent transition-colors"
                    >
                      {post.title}
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-slate-400">{post.category}</td>
                  <td className="px-6 py-4 text-slate-400">{post.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <Link
                        to={`/admin/yazi/${post.id}`}
                        className="px-3.5 py-1.5 text-sm font-semibold rounded-lg border border-border bg-primary-secondary text-slate-100 hover:border-accent hover:text-accent transition-all"
                      >
                        Düzenle
                      </Link>
                      <button
                        type="button"
                        className="px-3.5 py-1.5 text-sm font-semibold rounded-lg border border-border bg-transparent text-slate-400 hover:border-red-400 hover:text-red-400 transition-all"
                        onClick={(e) => handleDelete(e, post.id, post.title)}
                      >
                        Sil
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
