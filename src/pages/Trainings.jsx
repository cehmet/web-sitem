import { egitimler } from '../data/egitimler'

export default function Trainings() {
  return (
    <div className="animate-fade-in">
      <section className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">
          Eğitimlerim
        </h1>
        <p className="text-slate-400 text-lg">
          Tamamladığım kurslar, sertifikalar ve eğitim programları.
        </p>
      </section>

      <section className="flex flex-col gap-8">
        {egitimler.map((egitim) => (
          <article
            key={egitim.id}
            className="group relative bg-primary-card border border-border rounded-xl p-7 transition-all duration-200 hover:border-accent hover:-translate-y-0.5"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-wide text-accent mb-2">
              {egitim.year}
            </span>
            {egitim.featured && (
              <span className="absolute top-7 right-7 text-[0.7rem] font-semibold uppercase tracking-wide text-indigo-400 bg-indigo-400/15 px-2 py-1 rounded-md">
                Öne Çıkan
              </span>
            )}
            <h2 className="text-xl font-bold mb-1 text-slate-100 pr-24">
              {egitim.title}
            </h2>
            <span className="inline-block text-sm text-accent mb-3">
              {egitim.provider}
            </span>
            <p className="text-slate-400 text-[0.95rem] mb-4 leading-relaxed">
              {egitim.description}
            </p>
            {egitim.certificateUrl && (
              <a
                href={egitim.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-accent hover:text-accent-hover transition-colors"
              >
                Sertifikayı Görüntüle →
              </a>
            )}
          </article>
        ))}
      </section>
    </div>
  )
}
