import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { usePosts } from '../../context/PostsContext'

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
}

const initialForm = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  category: '',
  date: new Date().toISOString().slice(0, 10),
  readTime: '5 dk',
}

export default function AdminPostEdit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getPostById, addPost, updatePost } = usePosts()
  const isNew = id === 'yeni'

  const [form, setForm] = useState(initialForm)
  const [autoSlug, setAutoSlug] = useState(true)

  useEffect(() => {
    if (!isNew && id) {
      const post = getPostById(Number(id))
      if (post) {
        setForm({
          title: post.title || '',
          slug: post.slug || '',
          excerpt: post.excerpt || '',
          content: post.content || '',
          category: post.category || '',
          date: post.date || '',
          readTime: post.readTime || '5 dk',
        })
      }
    }
  }, [id, isNew, getPostById])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => {
      const next = { ...prev, [name]: value }
      if (name === 'title' && autoSlug) {
        next.slug = slugify(value)
      }
      return next
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return

    if (isNew) {
      const newId = addPost({
        ...form,
        slug: form.slug || slugify(form.title),
      })
      navigate(`/admin/yazi/${newId}`)
    } else {
      updatePost(Number(id), {
        ...form,
        slug: form.slug || slugify(form.title),
      })
      navigate('/admin')
    }
  }

  const inputClass = 'w-full py-3 px-4 text-base font-sans bg-primary-secondary border border-border rounded-xl text-slate-100 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/15 transition-all'
  const labelClass = 'block text-sm font-semibold text-slate-400 mb-2'

  return (
    <div className="max-w-[900px]">
      <header className="flex flex-col items-start mb-8">
        <Link to="/admin" className="mb-4 text-sm text-slate-400 hover:text-accent transition-colors">
          ← Yazılara dön
        </Link>
        <h1 className="text-2xl font-extrabold tracking-tight">
          {isNew ? 'Yeni Yazı' : 'Yazıyı Düzenle'}
        </h1>
      </header>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div>
          <label htmlFor="title" className={labelClass}>Başlık</label>
          <input
            id="title"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            placeholder="Yazı başlığı"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="slug" className={labelClass}>Slug (URL)</label>
          <div className="flex gap-4 items-center">
            <input
              id="slug"
              name="slug"
              value={form.slug}
              onChange={handleChange}
              onFocus={() => setAutoSlug(false)}
              placeholder="url-friendly-baslik"
              className={`${inputClass} flex-1`}
            />
            <label className="flex items-center gap-2 text-sm cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={autoSlug}
                onChange={(e) => setAutoSlug(e.target.checked)}
                className="w-auto"
              />
              Otomatik
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="category" className={labelClass}>Kategori</label>
            <input
              id="category"
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="React"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="date" className={labelClass}>Tarih</label>
            <input
              id="date"
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="readTime" className={labelClass}>Okuma süresi</label>
            <input
              id="readTime"
              name="readTime"
              value={form.readTime}
              onChange={handleChange}
              placeholder="5 dk"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="excerpt" className={labelClass}>Özet</label>
          <textarea
            id="excerpt"
            name="excerpt"
            value={form.excerpt}
            onChange={handleChange}
            rows={2}
            placeholder="Kısa açıklama"
            className={`${inputClass} resize-y min-h-[80px]`}
          />
        </div>

        <div>
          <label htmlFor="content" className={labelClass}>İçerik (Markdown desteklenir)</label>
          <textarea
            id="content"
            name="content"
            value={form.content}
            onChange={handleChange}
            rows={18}
            placeholder="## Alt başlık&#10;&#10;Paragraf metni..."
            className={`${inputClass} resize-y min-h-[300px]`}
          />
        </div>

        <div className="flex gap-4 pt-2">
          <Link
            to="/admin"
            className="inline-flex px-5 py-2.5 text-sm font-semibold rounded-xl border border-border bg-transparent text-slate-100 hover:border-accent hover:text-accent transition-all"
          >
            İptal
          </Link>
          <button
            type="submit"
            className="inline-flex px-5 py-2.5 text-sm font-semibold rounded-xl bg-gradient-to-r from-cyan-400 to-violet-400 text-primary border-0 hover:opacity-95 transition-opacity"
          >
            {isNew ? 'Yayınla' : 'Kaydet'}
          </button>
        </div>
      </form>
    </div>
  )
}
