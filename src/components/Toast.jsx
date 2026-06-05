import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

export function Toast({ message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 28, x: 24 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, y: 18, x: 24 }}
          className="fixed bottom-6 right-6 z-[70] flex items-center gap-3 rounded-2xl border border-accent/40 bg-card px-5 py-4 text-sm font-bold text-text shadow-glow"
        >
          <CheckCircle2 size={20} className="text-accent" />
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
