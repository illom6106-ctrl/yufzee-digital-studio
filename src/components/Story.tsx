import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { education, experience, interests, journey, principles } from '../data/story'
import { Reveal, Section } from './ui'

export function Experience() {
  return (
    <Section id="experience" n="06" title="WORK BEHIND THE WORK.">
      <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <p className="font-mono text-sm text-cyan">{experience.period}</p>
          <h3 className="mt-1 font-display text-2xl font-bold text-pearl">{experience.title}</h3>
          <p className="mt-3 text-lg">{experience.note}</p>
          <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2">{experience.items.map((x) => <li key={x} className="bg-obs p-4 text-pearl">{x}</li>)}</ul>
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className="font-mono text-sm text-silver">EDUCATION</h3>
          <ol className="mt-4 space-y-6 border-l border-white/15 pl-6">
            {education.map((e) => (
              <li key={e.title} className="relative"><span aria-hidden="true" className="absolute -left-[1.85rem] top-2 h-2 w-2 rounded-full bg-silver" />
                <p className="font-mono text-xs text-cyan">{e.year}</p><p className="font-display text-lg font-bold text-pearl">{e.title}</p>
                {e.detail && <p className="text-sm">{e.detail}</p>}<p className="text-sm">{e.note}</p></li>
            ))}
          </ol>
        </Reveal>
      </div>
    </Section>
  )
}

export function Journey() {
  const [i, setI] = useState(0)
  return (
    <Section id="journey" n="07" title="THE JOURNEY" className="bg-navy/60">
      <div className="grid gap-8 md:grid-cols-[1fr_1fr]">
        <ol className="space-y-1 border-l border-white/15">
          {journey.map(([t], n) => (
            <li key={t}><button aria-current={i === n} onClick={() => setI(n)} className={`relative min-h-12 w-full py-2 pl-6 text-left font-display text-lg font-bold transition-colors ${i === n ? 'text-pearl' : 'text-silver hover:text-pearl'}`}>
              <span aria-hidden="true" className={`absolute -left-[5px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full ${i === n ? 'bg-cyan' : 'bg-silver/50'}`} />{t}</button></li>
          ))}
        </ol>
        <div aria-live="polite" className="self-start rounded-3xl border border-white/10 bg-obs p-7 md:sticky md:top-24">
          <AnimatePresence mode="wait"><motion.div key={i} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.35 }}>
            <p className="grad font-display text-6xl font-extrabold">0{i + 1}</p><p className="mt-2 font-display text-2xl font-bold text-pearl">{journey[i][0]}</p><p className="mt-2 text-lg">{journey[i][1]}</p>
          </motion.div></AnimatePresence>
        </div>
      </div>
    </Section>
  )
}

export function Principles() {
  return (
    <Section id="principles" n="08" title="HOW I APPROACH CREATION.">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map(([t, d], i) => (
          <li key={t}><Reveal delay={(i % 4) * 0.06} className="h-full"><motion.div whileHover={{ y: -6 }} className="h-full rounded-3xl border border-white/10 bg-gradient-to-br from-navy to-obs p-6 hover:border-cyan/60">
            <p className="font-mono text-xs text-cyan">0{i + 1}</p><h3 className="mt-3 font-display text-xl font-bold text-pearl">{t}</h3><p className="mt-2 text-sm">{d}</p></motion.div></Reveal></li>
        ))}
      </ul>
    </Section>
  )
}

export function Beyond() {
  return (
    <Section id="beyond" n="09" title="BEYOND THE SCREEN." className="bg-navy/60">
      <ul className="divide-y divide-white/10 border-y border-white/10">
        {interests.map((x) => <li key={x}><motion.p whileHover={{ x: 10 }} className="py-5 font-display text-xl font-bold text-pearl hover:text-cyan md:text-3xl">{x}</motion.p></li>)}
      </ul>
    </Section>
  )
}
