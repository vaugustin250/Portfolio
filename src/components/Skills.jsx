import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView.js'

const skillGroups = [
  { title: 'AI / ML', skills: ['TensorFlow', 'Keras', 'Scikit-learn', 'OpenCV', 'NLP', 'CNN'] },
  { title: 'Frontend', skills: ['React.js', 'Vite', 'Tailwind CSS', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Backend', skills: ['Node.js', 'Express.js', 'Flask', 'JWT', 'MongoDB', 'APIs'] },
  { title: 'Mobile', skills: ['React Native', 'TypeScript', 'Redux Toolkit', 'Android', 'iTunes API'] },
  { title: 'Automation', skills: ['Python', 'RPA', 'Prompt Engineering', 'DeepSeek API', 'LangChain'] }
]

const proficiencies = [
  { name: 'Python', value: 90 },
  { name: 'React.js', value: 85 },
  { name: 'TensorFlow/Keras', value: 80 },
  { name: 'React Native', value: 80 },
  { name: 'Node.js', value: 75 }
]

export function Skills() {
  const [barRef, barsVisible] = useInView({ threshold: 0.25 })

  return (
    <section id="skills" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-accent">Skills</p>
          <h2 className="font-syne text-4xl font-extrabold text-text sm:text-5xl">Tech Stack</h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-5 h-1 w-32 origin-left rounded-full bg-accent"
          />
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: groupIndex * 0.08 }}
              className="rounded-3xl border border-border bg-card p-5 transition hover:border-accent/60 hover:shadow-glow"
            >
              <h3 className="font-syne text-xl font-bold text-text">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border bg-bg px-3 py-1.5 text-xs font-bold text-muted transition hover:border-accent hover:bg-accent hover:text-bg"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          ref={barRef}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 rounded-3xl border border-border bg-card p-6 sm:p-8"
        >
          <h3 className="mb-7 font-syne text-2xl font-bold text-text">Top Proficiencies</h3>
          <div className="space-y-6">
            {proficiencies.map((item) => (
              <div key={item.name}>
                <div className="mb-2 flex items-center justify-between text-sm font-bold">
                  <span className="text-text">{item.name}</span>
                  <span className="text-accent">{item.value}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-bg">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: barsVisible ? `${item.value}%` : 0 }}
                    transition={{ duration: 1.1, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-accent to-accent2"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
