import { motion, AnimatePresence } from 'framer-motion'

export default function AnimatedLayout({ children }){
  return (
    <AnimatePresence mode="wait">
      <motion.div key="page" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.45 }}>
        {children}
      </motion.div>
    </AnimatePresence>
  )
}