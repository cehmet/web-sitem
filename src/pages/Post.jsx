import { useParams, Link } from 'react-router-dom'
import { usePosts } from '../context/PostsContext'

export default function Post() {
  const { slug } = useParams()
  const { getPostBySlug } = usePosts()
  const post = getPostBySlug(slug)

  if (!post) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <h1 className="text-2xl font-bold mb-4">Yazı bulunamadı</h1>
        <Link to="/" className="text-slate-400 hover:text-accent transition-colors">← Ana sayfaya dön</Link>
      </div>
    )
  }

  return (
    <article className="max-w-[680px] animate-fade-in">
      <Link to="/" className="inline-block mb-8 text-sm text-slate-400 hover:text-accent transition-colors">
        ← Tüm yazılar
      </Link>

      <header className="mb-10">
        <span className="inline-block text-[0.7rem] font-bold uppercase tracking-wider text-accent mb-3 px-2.5 py-1 bg-accent/15 rounded-md">
          {post.category}
        </span>
        <h1 className="text-3xl font-extrabold mt-2 mb-3 tracking-tight leading-tight">
          {post.title}
        </h1>
        <div className="text-sm text-slate-500 flex items-center gap-1">
          <time>{post.date}</time>
          <span>·</span>
          <span>{post.readTime} okuma</span>
        </div>
      </header>

      <div className="post-content text-[1.05rem] leading-relaxed">
        {post.content.split('\n\n').map((paragraph, i) => {
          if (paragraph.startsWith('## ')) {
            return <h2 key={i}>{paragraph.replace('## ', '')}</h2>
          }
          if (paragraph.startsWith('### ')) {
            return <h3 key={i}>{paragraph.replace('### ', '')}</h3>
          }
          if (paragraph.startsWith('```')) {
            const code = paragraph.split('\n').slice(1, -1).join('\n')
            return <pre key={i}><code>{code}</code></pre>
          }
          if (paragraph.startsWith('- ')) {
            const items = paragraph.split('\n').filter(Boolean)
            return (
              <ul key={i}>
                {items.map((item, j) => (
                  <li key={j}>{item.replace(/^[-*] /, '')}</li>
                ))}
              </ul>
            )
          }
          return <p key={i}>{paragraph}</p>
        })}
      </div>
    </article>
  )
}
