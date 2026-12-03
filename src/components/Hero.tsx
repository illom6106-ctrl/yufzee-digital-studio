import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { profile } from '../data/profile'
import { btn, ease, Magnetic, wrap } from './ui'

const dots = Array.from({ length: 18 }, (_, i) => ({ l: (i * 41) % 100, t: (i * 29) % 100, s: 2 + (i % 3) }))

function Crystal() {
  const rings = [-25, 35, 80]
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id="c1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#885CFF" /><stop offset="1" stopColor="#48DDF2" /></linearGradient>
        <linearGradient id="c2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#EC66CA" /><stop offset="1" stopColor="#386BFF" /></linearGradient>
      </defs>
      <g className="orbit">{rings.map((r) => <g key={r} transform={`rotate(${r} 100 100)`}><ellipse cx="100" cy="100" rx="98" ry="30" fill="none" stroke="url(#c1)" strokeWidth=".8" /><circle cx="198" cy="100" r="3" fill="#48DDF2" /></g>)}</g>
      <polygon points="100,18 160,100 100,100" fill="url(#c1)" /><polygon points="100,18 40,100 100,100" fill="url(#c2)" />
      <polygon points="100,182 160,100 100,100" fill="url(#c2)" opacity=".85" /><polygon points="100,182 40,100 100,100" fill="url(#c1)" opacity=".8" />
      <polygon points="100,18 130,59 100,100 70,59" fill="#F3F2F8" opacity=".22" />
      <path d="M100 18L160 100L100 182L40 100Z M40 100h120M100 18v164" fill="none" stroke="#F3F2F8" strokeOpacity=".45" strokeWidth="1" />
      <g className="orbit-r"><ellipse cx="100" cy="100" rx="70" ry="90" fill="none" stroke="#EC66CA" strokeOpacity=".6" strokeWidth=".8" transform="rotate(20 100 100)" /></g>
    </svg>
  )
}

export default function Hero() {
  const mx = useMotionValue(0), my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 50, damping: 18 }), sy = useSpring(my, { stiffness: 50, damping: 18 })
  const rY = useTransform(sx, [-0.5, 0.5], [-18, 18]), rX = useTransform(sy, [-0.5, 0.5], [14, -14])
  const gx = useTransform(sx, [-0.5, 0.5], [30, -30]), gy = useTransform(sy, [-0.5, 0.5], [30, -30])
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-24"
      onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5) }}>
      {dots.map((d, i) => <span key={i} aria-hidden="true" className="absolute rounded-full bg-cyan/50" style={{ left: `${d.l}%`, top: `${d.t}%`, width: d.s, height: d.s }} />)}
      <div className={`${wrap} relative grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]`}>
        <div className="min-w-0">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.8 }} className="font-mono text-xs tracking-widest text-cyan">{profile.descriptor}</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 1.4, ease }} className="mt-3 min-w-0 font-display text-[clamp(2.25rem,12vw,3.4rem)] sm:text-[clamp(3.4rem,12vw,5.5rem)] lg:text-[clamp(3.4rem,6.5vw,5rem)] font-extrabold leading-[0.9] tracking-tight">
            <span className="grad block">{profile.brand}</span>
            <span className="mt-5 block max-w-xl text-[clamp(1.2rem,3.2vw,2rem)] font-bold leading-tight tracking-normal text-pearl">{profile.headline}</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }} className="mt-5 max-w-md">{profile.intro}</motion.p>
          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="mt-5 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] tracking-widest text-silver">{profile.roles.map((r) => <li key={r}>{r}</li>)}</motion.ul>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1 }} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Magnetic><a href="#about" className={`${btn} bg-pearl text-obs`}>EXPLORE MY WORLD</a></Magnetic>
            <Magnetic><a href="#work" className={`${btn} border border-white/25 text-pearl`}>VIEW MY PROJECTS</a></Magnetic>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, delay: 1.2, ease }} className="relative mx-auto aspect-square w-full max-w-[460px] min-w-0" style={{ perspective: 900 }}>
          <motion.div aria-hidden="true" style={{ x: gx, y: gy, background: 'conic-gradient(from 90deg,#885CFF,#48DDF2,#EC66CA,#386BFF,#885CFF)' }} className="absolute inset-[12%] rounded-full opacity-35 blur-3xl" />
          <motion.div className="float absolute inset-[6%]" style={{ rotateX: rX, rotateY: rY }}><Crystal /></motion.div>
        </motion.div>
      </div>
      <a href="#about" aria-label="Scroll to About" className="absolute bottom-5 left-1/2 grid -translate-x-1/2 justify-items-center gap-1 text-silver hover:text-cyan"><span className="h-8 w-px bg-gradient-to-b from-transparent to-cyan" /><ArrowDown className="h-4 w-4" /></a>
    </section>
  )
}
