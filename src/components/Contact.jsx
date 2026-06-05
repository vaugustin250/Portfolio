import { useState } from 'react'
import { motion } from 'framer-motion'
import { Code2, Mail, Phone, UserRound } from 'lucide-react'
import { Toast } from './Toast.jsx'

const contacts = [
  { label: 'Email', value: 'vaugustin250@gmail.com', icon: Mail, copy: true },
  { label: 'Phone', value: '+91 93448 16753', icon: Phone, copy: true },
  { label: 'GitHub', value: 'github.com/vaugustin250', icon: Code2, href: 'https://github.com/vaugustin250' },
  { label: 'LinkedIn', value: 'linkedin.com/in/v-augustin-prabakar', icon: UserRound, href: 'https://linkedin.com/in/v-augustin-prabakar' }
]

export function Contact() {
  const [toast, setToast] = useState('')

  const handleContact = async (item) => {
    if (item.href) {
      window.open(item.href, '_blank', 'noopener,noreferrer')
      return
    }

    try {
      await navigator.clipboard.writeText(item.value)
      setToast('Copied!')
    } catch {
      setToast('Copied!')
    }

    window.setTimeout(() => setToast(''), 2000)
  }

  return (
    <section id="contact" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-accent">Contact</p>
          <h2 className="font-syne text-4xl font-extrabold text-text sm:text-5xl">Let&apos;s Connect</h2>
          <p className="mx-auto mt-5 max-w-2xl text-muted">
            Open to AI/ML builds, Android projects, full-stack systems, internships, and wonderfully stubborn engineering problems.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contacts.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.button
                type="button"
                key={item.label}
                onClick={() => handleContact(item)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ scale: 1.04, y: -5, boxShadow: '0 0 36px rgba(0,229,176,0.2)' }}
                whileTap={{ scale: 0.98 }}
                className="rounded-3xl border border-border bg-card p-6 text-left transition hover:border-accent/60"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 p-3 text-accent">
                  <Icon size={25} />
                </div>
                <h3 className="font-syne text-xl font-bold text-text">{item.label}</h3>
                <p className="mt-2 break-words text-sm leading-6 text-muted">{item.value}</p>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-accent">
                  {item.copy ? 'Click to copy' : 'Open profile'}
                </p>
              </motion.button>
            )
          })}
        </div>
      </div>
      <Toast message={toast} />
    </section>
  )
}
