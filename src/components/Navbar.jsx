import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = ['Home', 'Projects', 'Skills', 'About', 'Contact']

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToSection = (label) => {
    const target = document.getElementById(label.toLowerCase())
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setIsOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed left-0 top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled ? 'border-border bg-card/95 shadow-glow backdrop-blur-xl' : 'border-transparent bg-bg/30 backdrop-blur-sm'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <button
          type="button"
          onClick={() => scrollToSection('Home')}
          className="font-syne text-2xl font-extrabold tracking-tight text-accent"
          aria-label="Go to home"
        >
          VAP
        </button>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link}
              onClick={() => scrollToSection(link)}
              className="text-sm font-semibold text-muted transition hover:text-accent"
            >
              {link}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          className="rounded-full border border-border p-2 text-text md:hidden"
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-border bg-card/98 md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col px-5 py-4">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link}
                  onClick={() => scrollToSection(link)}
                  className="rounded-xl px-2 py-3 text-left font-semibold text-muted transition hover:bg-bg hover:text-accent"
                >
                  {link}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
