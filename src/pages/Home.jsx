import { Link } from 'react-router-dom'
import { usePosts } from '../context/PostsContext'

export default function Home() {
  const { posts } = usePosts()
  return (
    <div className="animate-fade-in">
      <section className="mb-14 pt-2">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-4 bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400 bg-clip-text text-transparent bg-[length:200%_auto] hover:bg-[position:100%_0] transition-all duration-700">
          Yazılım Geliştirici Bloğu
        </h1>
        <p className="text-slate-400 text-lg max-w-xl leading-relaxed">
          React, JavaScript ve modern web teknolojileri hakkında düşünceler, ipuçları ve deneyimler.
        </p>
      </section>

      <section className="flex flex-col gap-6">
        {posts.map((post, i) => (
          <article
            key={post.id}
            className="group relative bg-primary-card border border-border rounded-2xl p-7 transition-all duration-300 hover:border-border-hover hover:-translate-y-1 hover:shadow-card-hover animate-slide-up"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <span className="inline-block text-[0.7rem] font-bold uppercase tracking-wider text-accent mb-3 px-2.5 py-1 bg-accent/15 rounded-md">
              {post.category}
            </span>
            <h2 className="text-xl font-bold mb-2 tracking-tight">
              <Link to={`/post/${post.slug}`} className="text-slate-100 hover:text-accent transition-colors">
                {post.title}
              </Link>
            </h2>
            <p className="text-slate-400 text-[0.95rem] mb-4 leading-relaxed">
              {post.excerpt}
            </p>
            <div className="text-sm text-slate-500 flex items-center gap-1">
              <time>{post.date}</time>
              <span>·</span>
              <span>{post.readTime} okuma</span>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
