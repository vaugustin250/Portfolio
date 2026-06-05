import { motion } from 'framer-motion'
import { Award, Brain, GitBranch, Rocket } from 'lucide-react'
import { useCountUp } from '../hooks/useCountUp.js'
import { useInView } from '../hooks/useInView.js'

const stats = [
  { number: '15+', label: 'Projects Built', icon: Rocket },
  { number: '50K+', label: 'Images Trained (CNN)', icon: Brain },
  { number: '9', label: 'GitHub Repositories', icon: GitBranch },
  { number: '4', label: 'Certifications', icon: Award }
]

function StatCard({ stat, index, active }) {
  const Icon = stat.icon
  const value = useCountUp(stat.number, active)

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -6, boxShadow: '0 0 34px rgba(0,229,176,0.18)' }}
      className="rounded-3xl border border-border bg-bg/70 p-6 text-center transition hover:border-accent/60"
    >
      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-accent">
        <Icon size={26} />
      </div>
      <div className="font-syne text-4xl font-extrabold text-text">{value}</div>
      <p className="mt-2 text-sm font-semibold text-muted">{stat.label}</p>
    </motion.div>
  )
}

export function Highlights() {
  const [sectionRef, active] = useInView({ threshold: 0.25 })

  return (
    <section ref={sectionRef} className="bg-card/45 px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-accent">Highlights</p>
          <h2 className="font-syne text-4xl font-extrabold text-text sm:text-5xl">Proof In Motion</h2>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} active={active} />
          ))}
        </div>
      </div>
    </section>
  )
}
