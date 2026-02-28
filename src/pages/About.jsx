import { Link } from 'react-router-dom'

export default function About() {
  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-extrabold mb-7 tracking-tight">
        Hakkımda
      </h1>
      <div className="space-y-4">
        <p className="text-slate-400 leading-relaxed">
          Ben bir yazılım geliştiricisiyim. Bu blog, öğrendiklerimi paylaşmak ve 
          React, JavaScript ile modern web teknolojilerindeki deneyimlerimi 
          aktarmak için oluşturuldu.
        </p>
        <p className="text-slate-400 leading-relaxed">
          Yazılarımda pratik örnekler, en iyi uygulamalar ve günlük geliştirme 
          süreçlerimden çıkardığım dersleri bulacaksınız.
        </p>
        <p className="text-slate-400 leading-relaxed">
          İletişim ve geri bildirimleriniz için benimle iletişime geçebilirsiniz.
        </p>
        <Link
          to="/"
          className="inline-block mt-6 font-semibold text-accent hover:text-accent-hover hover:translate-x-1 transition-all duration-200"
        >
          Yazılara göz at →
        </Link>
      </div>
    </div>
  )
}
