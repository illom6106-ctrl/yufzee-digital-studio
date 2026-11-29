import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ease } from './ui'

// Short, non-blocking logo intro (pointer-events none, ~1.4s). Skipped for reduced motion.
export default function Intro() {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(true)
  useEffect(() => { const t = setTimeout(() => setShow(false), reduce ? 0 : 1400); return () => clearTimeout(t) }, [reduce])
  return (
    <AnimatePresence>
      {show && !reduce && (
        <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.5 }} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] grid place-items-center bg-obs">
          <div className="text-center">
            <svg viewBox="0 0 64 72" className="mx-auto h-24 w-24"><defs><linearGradient id="ig" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#885CFF" /><stop offset=".6" stopColor="#48DDF2" /><stop offset="1" stopColor="#EC66CA" /></linearGradient></defs>
              <motion.path d="M12 12l20 28M52 12L32 40M32 40v22" fill="none" stroke="url(#ig)" strokeWidth="8" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, ease }} /></svg>
            <motion.p initial={{ opacity: 0, letterSpacing: '0.1em' }} animate={{ opacity: 1, letterSpacing: '0.4em' }} transition={{ duration: 0.8, delay: 0.4 }} className="mt-4 font-display text-xl font-extrabold text-pearl">YUFZEE</motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
