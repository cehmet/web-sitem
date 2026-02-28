import { projects } from '../data/projects'

export default function Projects() {
  return (
    <div className="animate-fade-in">
      <section className="mb-14">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
          Projelerim
        </h1>
        <p className="text-slate-400 text-lg">
          Geliştirdiğim uygulamalar, araçlar ve kişisel projeler.
        </p>
      </section>

      <section className="flex flex-col gap-6">
        {projects.map((project, i) => (
          <article
            key={project.id}
            className="group relative bg-primary-card border border-border rounded-2xl p-7 transition-all duration-300 hover:border-border-hover hover:-translate-y-1 hover:shadow-card-hover"
          >
            <span className="inline-block text-[0.7rem] font-bold uppercase tracking-wider text-accent mb-3 px-2.5 py-1 bg-accent/15 rounded-md">
              {project.year}
            </span>
            {project.featured && (
              <span className="absolute top-7 right-7 text-[0.7rem] font-bold uppercase tracking-wide text-violet-400 bg-violet-400/15 px-2.5 py-1 rounded-md">
                Öne Çıkan
              </span>
            )}
            <h2 className="text-xl font-bold mb-2 tracking-tight text-slate-100 pr-24">
              {project.title}
            </h2>
            <p className="text-slate-400 text-[0.95rem] mb-4 leading-relaxed">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono text-accent bg-accent/15 px-2 py-1 rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex gap-5 text-sm font-semibold">
              {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-hover transition-colors">
                  Canlı Demo →
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-hover transition-colors">
                  GitHub
                </a>
              )}
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
