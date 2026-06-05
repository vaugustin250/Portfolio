import { motion } from 'framer-motion'
import { ExternalLink, GitFork, Star } from 'lucide-react'

const languageColors = {
  Python: '#3776AB',
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  HTML: '#E34F26',
  CSS: '#663399',
  default: '#00E5B0'
}

export function ProjectCard({ project }) {
  const language = project.language || project.stack?.[0] || 'Code'
  const languageColor = languageColors[language] || languageColors.default

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 18 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -8, boxShadow: '0 18px 60px rgba(0, 229, 176, 0.18)' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`group relative flex min-h-[360px] flex-col overflow-hidden rounded-3xl border bg-card/86 p-6 backdrop-blur transition ${
        project.featured ? 'border-accent/65 shadow-glow' : 'border-border'
      }`}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-0 transition group-hover:opacity-100" />
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg/70 px-3 py-1 text-xs font-bold text-muted">
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: languageColor }} />
          {language}
        </span>
        <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent">{project.category}</span>
      </div>

      <h3 className="font-syne text-2xl font-bold leading-tight text-text">{project.name}</h3>
      <p className="mt-4 line-clamp-2 text-sm leading-6 text-muted">{project.description}</p>
      <p className="mt-4 flex-1 text-sm leading-7 text-[#9bb8b2]">{project.longDesc}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.slice(0, 5).map((tech) => (
          <span key={tech} className="rounded-full border border-border bg-bg/70 px-3 py-1 text-xs font-semibold text-muted">
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-border pt-5 text-sm">
        <div className="flex items-center gap-4 text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Star size={16} className="text-accent2" />
            {project.stargazers_count ?? 0}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <GitFork size={16} className="text-accent" />
            {project.forks_count ?? 0}
          </span>
        </div>
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-bold text-accent transition hover:text-accent2"
        >
          View Code <ExternalLink size={15} />
        </a>
      </div>
    </motion.article>
  )
}
