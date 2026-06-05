import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Code2 } from 'lucide-react'

const roles = ['Android Developer', 'Full-Stack Engineer', 'AI/ML Engineer', 'Generative AI Builder', 'Automation Developer']

const letterContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.035
    }
  }
}

const letterVariant = {
  hidden: { y: 40, opacity: 0, rotateX: -80 },
  visible: { y: 0, opacity: 1, rotateX: 0, transition: { duration: 0.55, ease: 'easeOut' } }
}

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const nameLetters = useMemo(() => 'V Augustin Prabakar'.split(''), [])

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((index) => (index + 1) % roles.length)
    }, 2200)

    return () => clearInterval(timer)
  }, [])

  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(0,229,176,0.16),transparent_34%),radial-gradient(circle_at_82%_72%,rgba(245,166,35,0.11),transparent_30%)]" />
      <div className="particles" aria-hidden="true">
        {Array.from({ length: 20 }).map((_, index) => (
          <span key={index} className="particle" />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5 text-lg font-semibold text-muted"
        >
          Hi, I&apos;m
        </motion.p>

        <motion.h1
          variants={letterContainer}
          initial="hidden"
          animate="visible"
          className="font-syne text-5xl font-extrabold leading-tight tracking-tight text-text sm:text-6xl md:text-8xl"
        >
          {nameLetters.map((letter, index) => (
            <motion.span key={`${letter}-${index}`} variants={letterVariant} className="inline-block">
              {letter === ' ' ? '\u00A0' : letter}
            </motion.span>
          ))}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-6 min-h-12 font-syne text-2xl font-bold text-accent sm:text-3xl"
        >
          {roles[roleIndex]}
          <span className="ml-1 inline-block animate-blink text-accent2">|</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mx-auto mt-7 max-w-3xl text-base leading-8 text-muted sm:text-lg"
        >
          B.Tech student in Data Science & Cyber Security at Karunya Institute. 15+ production-grade projects shipped independently — AI pipelines, Android apps, deployed web systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.78 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <motion.a
            whileHover={{ scale: 1.05, boxShadow: '0 0 36px rgba(0,229,176,0.45)' }}
            whileTap={{ scale: 0.98 }}
            href="#projects"
            className="rounded-full bg-accent px-7 py-3 font-bold text-bg transition"
          >
            View Projects
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05, boxShadow: '0 0 36px rgba(0,229,176,0.28)' }}
            whileTap={{ scale: 0.98 }}
            href="https://github.com/vaugustin250"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-accent px-7 py-3 font-bold text-accent transition hover:bg-accent/10"
          >
            <Code2 size={18} />
            GitHub
          </motion.a>
        </motion.div>
      </div>

      <motion.a
        href="#projects"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 12, 0] }}
        transition={{ opacity: { delay: 1.1 }, y: { repeat: Infinity, duration: 1.7 } }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 rounded-full border border-border p-3 text-accent"
        aria-label="Scroll to projects"
      >
        <ArrowDown size={22} />
      </motion.a>
    </section>
  )
}
