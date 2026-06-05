import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { categories, projects as staticProjects } from '../data/projects.js'
import { ProjectCard } from './ProjectCard.jsx'

function SkeletonCard() {
  return (
    <div className="rounded-3xl border border-border bg-card p-6">
      <div className="mb-6 flex justify-between">
        <div className="h-7 w-28 animate-pulse rounded-full bg-border" />
        <div className="h-7 w-20 animate-pulse rounded-full bg-border" />
      </div>
      <div className="h-8 w-3/4 animate-pulse rounded-lg bg-border" />
      <div className="mt-5 h-4 w-full animate-pulse rounded bg-border" />
      <div className="mt-3 h-4 w-5/6 animate-pulse rounded bg-border" />
      <div className="mt-8 flex flex-wrap gap-2">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="h-7 w-20 animate-pulse rounded-full bg-border" />
        ))}
      </div>
      <div className="mt-10 h-px bg-border" />
      <div className="mt-5 h-5 w-2/3 animate-pulse rounded bg-border" />
    </div>
  )
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [githubRepos, setGithubRepos] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const fetchedRef = useRef(false)

  useEffect(() => {
    if (fetchedRef.current) return
    fetchedRef.current = true

    const controller = new AbortController()

    fetch('https://api.github.com/users/vaugustin250/repos', { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : []))
      .then((repos) => setGithubRepos(Array.isArray(repos) ? repos : []))
      .catch(() => setGithubRepos([]))
      .finally(() => setIsLoading(false))

    return () => controller.abort()
  }, [])

  const mergedProjects = useMemo(() => {
    const reposByName = new Map(githubRepos.map((repo) => [repo.name, repo]))

    return [...staticProjects]
      .sort((first, second) => Number(second.featured) - Number(first.featured))
      .map((project) => {
        const repo = reposByName.get(project.repoSlug)
        return {
          ...project,
          stargazers_count: repo?.stargazers_count ?? 0,
          forks_count: repo?.forks_count ?? 0,
          language: repo?.language || project.stack[0]
        }
      })
  }, [githubRepos])

  const filteredProjects = activeCategory === 'All'
    ? mergedProjects
    : mergedProjects.filter((project) => project.category === activeCategory)

  return (
    <section id="projects" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-accent">Portfolio</p>
          <h2 className="font-syne text-4xl font-extrabold text-text sm:text-5xl">What I&apos;ve Built</h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mx-auto mt-5 h-1 w-32 origin-center rounded-full bg-accent"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 flex flex-wrap justify-center gap-3"
        >
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-5 py-2 text-sm font-bold transition ${
                activeCategory === category
                  ? 'border-accent bg-accent text-bg shadow-glow'
                  : 'border-border bg-card text-muted hover:border-accent hover:text-accent'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        ) : (
          <motion.div layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  )
}
