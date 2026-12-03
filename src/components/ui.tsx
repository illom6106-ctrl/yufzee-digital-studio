import { useEffect, useRef, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1] as const // motion language: one easing, durations .5 / .8 / 1.2
export const wrap = 'mx-auto w-full max-w-6xl px-5 md:px-8'
export const btn = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform active:scale-95'

export const Reveal = ({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.8, delay, ease }}>{children}</motion.div>
)

export function Magnetic({ children }: { children: ReactNode }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 150, damping: 15 }), sy = useSpring(y, { stiffness: 150, damping: 15 })
  return (
    <motion.div className="inline-block" style={{ x: sx, y: sy }}
      onPointerMove={(e) => { if (e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * 0.2); y.set((e.clientY - r.top - r.height / 2) * 0.2) }}
      onPointerLeave={() => { x.set(0); y.set(0) }}>{children}</motion.div>
  )
}

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const el = ref.current!
    const move = (e: PointerEvent) => { el.style.opacity = '1'; el.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; el.dataset.on = (e.target as Element).closest('a,button') ? '1' : '0' }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return <div ref={ref} aria-hidden="true" className="cursor"><span /></div>
}

export const Section = ({ id, n, title, sub, children, className = '' }: { id: string; n: string; title: string; sub?: string; children: ReactNode; className?: string }) => (
  <section id={id} className={`relative py-20 md:py-28 ${className}`}>
    <div className={`${wrap} relative`}>
      <span aria-hidden="true" className="pointer-events-none absolute -top-6 right-5 font-display text-[6rem] font-extrabold leading-none text-transparent md:right-8 md:text-[10rem]" style={{ WebkitTextStroke: '1px rgba(157,165,184,.22)' }}>{n}</span>
      <Reveal className="relative mb-10 max-w-3xl md:mb-14">
        <p className="font-mono text-sm text-cyan">{n}</p>
        <h2 className="mt-2 font-display break-words text-[clamp(1.8rem,6.2vw,3.75rem)] font-extrabold leading-[1.05] text-pearl">{title}</h2>
        {sub && <p className="mt-4 max-w-xl">{sub}</p>}
      </Reveal>
      {children}
    </div>
  </section>
)
