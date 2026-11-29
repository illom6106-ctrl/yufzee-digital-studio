import { useEffect, useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, Github, X } from 'lucide-react'
import { FILTERS, projects, type Project } from '../data/projects'
import { btn, Section } from './ui'

function Cover({ p, className = '' }: { p: Project; className?: string }) {
  const id = useId().replace(/:/g, ''), v = Number(p.n) % 3
  return (
    <svg viewBox="0 0 400 250" role="img" aria-label={`Cover artwork for ${p.title}`} preserveAspectRatio="xMidYMid slice" className={className}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={p.hue[0]} /><stop offset="1" stopColor={p.hue[1]} /></linearGradient></defs>
      <rect width="400" height="250" fill="#080910" /><rect width="400" height="250" fill={`url(#${id})`} opacity=".5" />
      {v === 0 && <circle cx="300" cy="90" r="90" fill="none" stroke="#F3F2F8" strokeOpacity=".45" strokeWidth="1.5" />}
      {v === 1 && <polygon points="300,10 390,170 210,170" fill="none" stroke="#F3F2F8" strokeOpacity=".45" strokeWidth="1.5" />}
      {v === 2 && [0, 1, 2, 3].map((i) => <path key={i} d={`M0 ${150 + i * 22}Q200 ${90 + i * 22} 400 ${150 + i * 22}`} fill="none" stroke="#F3F2F8" strokeOpacity=".4" />)}
      <text x="20" y="226" fontFamily="Syne,Arial,sans-serif" fontSize="110" fontWeight="800" fill="#F3F2F8" opacity=".85">{p.n}</text>
    </svg>
  )
}

function Modal({ p, onClose }: { p: Project; onClose: () => void }) {
  const [down, setDown] = useState(false)
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'; window.addEventListener('keydown', k)
    if (p.url) fetch(p.url, { mode: 'no-cors' }).catch(() => setDown(true))
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k) }
  }, [p.url, onClose])
  const row = (k: string, v: string) => <div><dt className="font-mono text-xs text-silver">{k}</dt><dd className="text-pearl">{v}</dd></div>
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] grid place-items-center bg-obs/85 p-4 backdrop-blur" onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-label={p.title} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/10 bg-navy" onClick={(e) => e.stopPropagation()}>
        <button autoFocus aria-label="Close" onClick={onClose} className="absolute right-3 top-3 z-10 grid h-12 w-12 place-items-center rounded-full bg-obs/70"><X /></button>
        <Cover p={p} className="aspect-[16/9] w-full" />
        <div className="p-6">
          <h3 className="font-display text-2xl font-extrabold text-pearl">{p.title}</h3>
          <p className="mt-2">{p.desc}</p>
          <dl className="mt-5 grid gap-4 sm:grid-cols-3">{row('Category', p.category)}{row('Role', p.role)}{row('Status', p.status)}</dl>
          {p.notes && <p className="mt-5">{p.notes}</p>}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className={`${btn} bg-pearl text-obs`}>View website<ExternalLink className="h-4 w-4" /><span className="sr-only"> (opens in a new tab)</span></a>}
            {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" className={`${btn} border border-white/25 text-pearl`}><Github className="h-4 w-4" />Repository</a>}
            {!p.url && <a href="#jarvis" onClick={onClose} className={`${btn} bg-pearl text-obs`}>Open the JARVIS section</a>}
          </div>
          {down && <p role="status" className="mt-4 text-sm text-magenta">This demo couldn't be reached right now. Please try again later.</p>}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Portfolio() {
  const [f, setF] = useState('All'), [sel, setSel] = useState<Project | null>(null)
  const list = f === 'All' ? projects : projects.filter((p) => p.tags.includes(f))
  return (
    <Section id="work" n="05" title="MY PORTFOLIO UNIVERSE" sub="Independent concept projects created for portfolio exploration.">
      <div role="group" aria-label="Filter projects" className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
        {FILTERS.map((x) => <button key={x} aria-pressed={f === x} onClick={() => setF(x)} className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold ${f === x ? 'bg-cyan text-obs' : 'border border-white/20 text-pearl'}`}>{x}</button>)}
      </div>
      <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.article layout key={p.id} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.5 }} className="group overflow-hidden rounded-3xl border border-white/10 bg-navy">
              <button onClick={() => setSel(p)} aria-label={`Open case study: ${p.title}`} className="block w-full overflow-hidden"><Cover p={p} className="aspect-[16/10] w-full transition-transform duration-700 group-hover:scale-105" /></button>
              <div className="p-5">
                <p className="font-mono text-[11px] text-cyan">{p.status.toUpperCase()}</p>
                <h3 className="mt-1 font-display text-xl font-bold text-pearl">{p.title}</h3>
                <p className="text-sm text-silver">{p.category}</p>
                <p className="mt-2 text-sm">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button onClick={() => setSel(p)} className="min-h-11 rounded-full border border-white/25 px-4 text-sm font-semibold text-pearl">Case study</button>
                  {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 rounded-full bg-pearl px-4 text-sm font-semibold text-obs">View website<ExternalLink className="h-4 w-4" /><span className="sr-only"> (opens in a new tab)</span></a>}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>{sel && <Modal key={sel.id} p={sel} onClose={() => setSel(null)} />}</AnimatePresence>
    </Section>
  )
}
