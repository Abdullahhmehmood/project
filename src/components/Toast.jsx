import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, AlertCircle } from 'lucide-react'

export default function Toast({ toast }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="fixed bottom-6 right-6 z-[100] flex max-w-sm items-start gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl"
        >
          {toast.type === 'error' ? (
            <AlertCircle className="mt-0.5 shrink-0 text-red-500" size={18} />
          ) : (
            <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-500" size={18} />
          )}
          <p className="text-sm font-medium text-text">{toast.message}</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
