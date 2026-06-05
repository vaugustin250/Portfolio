import { motion } from 'framer-motion'
import { CheckCircle2, GraduationCap, Sparkles } from 'lucide-react'

const certifications = [
  'AI/ML project development and model deployment',
  'Full-stack web systems with authentication',
  'React Native mobile application engineering',
  'Automation workflows with Python and RPA'
]

const aiTools = ['Claude', 'ChatGPT', 'Gemini', 'DeepSeek API', 'Prompt Engineering', 'LangChain', 'No-Code Platforms']

export function About() {
  return (
    <section id="about" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-accent">About</p>
          <h2 className="font-syne text-4xl font-extrabold text-text sm:text-5xl">Education & Builder DNA</h2>
        </motion.div>

        <div className="grid gap-7 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl border border-border bg-card p-7 sm:p-8"
          >
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="absolute left-0 top-0 h-full w-1 origin-top bg-accent"
            />
            <div className="flex items-start gap-4">
              <div className="rounded-2xl border border-accent/30 bg-accent/10 p-3 text-accent">
                <GraduationCap size={28} />
              </div>
              <div>
                <h3 className="font-syne text-2xl font-bold text-text">Karunya Institute of Technology & Sciences</h3>
                <p className="mt-3 text-lg font-semibold text-accent">B.Tech — Data Science & Cyber Security</p>
                <p className="mt-2 text-muted">2023–2027 · CGPA: 7.0 · Coimbatore</p>
                <p className="mt-6 leading-8 text-[#9bb8b2]">
                  I build at the intersection of applied AI, mobile apps, automation, and deployed web products. My preference is practical: ship systems that survive contact with real users.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-border bg-card p-7 sm:p-8"
          >
            <h3 className="font-syne text-2xl font-bold text-text">Certifications</h3>
            <div className="mt-6 space-y-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-bg/55 p-4"
                >
                  <CheckCircle2 className="mt-0.5 shrink-0 text-accent" size={21} />
                  <span className="text-sm font-semibold leading-6 text-muted">{cert}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-7 rounded-3xl border border-border bg-card p-7 sm:p-8"
        >
          <div className="mb-5 flex items-center gap-3">
            <Sparkles className="text-accent2" />
            <h3 className="font-syne text-2xl font-bold text-text">AI Tools I Work With</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {aiTools.map((tool) => (
              <span key={tool} className="rounded-full border border-accent/25 bg-accent/10 px-4 py-2 text-sm font-bold text-accent">
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
