import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bot, Code2, FileSpreadsheet, Monitor, Palette, type LucideIcon } from 'lucide-react'
import { groups, LEVELS, type Level } from '../data/skills'
import { mindset } from '../data/story'
import { Section } from './ui'

const icons: LucideIcon[] = [Code2, Monitor, Bot, FileSpreadsheet, Palette]
const tone: Record<Level, string> = { 'Practical experience': 'bg-cyan/15 text-cyan', 'Basic knowledge': 'bg-silver/15 text-pearl', 'Currently learning': 'bg-magenta/15 text-magenta', 'Personal experimentation': 'bg-violet/25 text-pearl' }

export function Mindset() {
  const [i, setI] = useState(0)
  return (
    <Section id="mindset" n="02" title="CURIOUS BY DEFAULT. BUILT THROUGH EXPERIMENTATION." className="bg-navy/60">
      <div className="grid gap-8 md:grid-cols-[1fr_1.2fr] md:items-center">
        <div role="group" aria-label="Mindset" className="flex flex-wrap gap-2">
          {mindset.map(([t], n) => <button key={t} aria-pressed={i === n} onClick={() => setI(n)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors ${i === n ? 'border-cyan bg-cyan/15 text-pearl' : 'border-white/15 hover:border-white/40'}`}>{t}</button>)}
        </div>
        <div aria-live="polite" className="relative min-h-52 overflow-hidden rounded-3xl border border-white/10 bg-obs p-7">
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }}>
              <p className="grad font-display text-7xl font-extrabold">0{i + 1}</p>
              <p className="mt-2 font-display text-2xl font-bold text-pearl">{mindset[i][0]}</p>
              <p className="mt-2 text-lg">{mindset[i][1]}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  )
}

export function Skills() {
  const [g, setG] = useState(0)
  const cur = groups[g]
  return (
    <Section id="skills" n="03" title="SKILLS & TECHNICAL EXPLORATION" sub="Choose a planet to explore. Skills are labelled honestly by how I have used them, not scored.">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="relative mx-auto aspect-square w-[min(88vw,420px)]">
          {[96, 62].map((s) => <div key={s} aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" style={{ width: `${s}%`, height: `${s}%` }} />)}
          <p aria-hidden="true" className="grad absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-lg font-extrabold">YUFZEE</p>
          {groups.map((x, i) => {
            const a = ((-90 + i * 72) * Math.PI) / 180, I = icons[i]
            return (
              <button key={x.title} aria-pressed={g === i} aria-label={x.title} onClick={() => setG(i)} style={{ left: `${50 + 38 * Math.cos(a)}%`, top: `${50 + 38 * Math.sin(a)}%` }} className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1">
                <span className={`grid h-14 w-14 place-items-center rounded-full border transition-all ${g === i ? 'scale-110 border-cyan bg-cyan/20 shadow-[0_0_30px_rgba(72,221,242,.4)]' : 'border-white/20 bg-navy'}`}><I className="h-6 w-6 text-pearl" /></span>
                <span className="text-[11px] font-semibold text-pearl">{x.short}</span>
              </button>
            )
          })}
        </div>
        <div aria-live="polite">
          <h3 className="font-display text-2xl font-bold text-pearl">{cur.title}</h3>
          <div className="mt-5 space-y-4">
            {LEVELS.map((lv) => { const s = cur.skills.filter(([, l]) => l === lv); return s.length ? (
              <div key={lv}><p className="font-mono text-xs text-silver">{lv}</p><ul className="mt-2 flex flex-wrap gap-2">{s.map(([n]) => <li key={n} className={`rounded-full px-3 py-1.5 text-sm ${tone[lv]}`}>{n}</li>)}</ul></div>
            ) : null })}
          </div>
        </div>
      </div>
    </Section>
  )
}
