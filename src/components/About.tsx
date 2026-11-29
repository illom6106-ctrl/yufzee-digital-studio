import { motion } from 'framer-motion'
import { asset, profile } from '../data/profile'
import { Reveal, Section, ease } from './ui'

const steps = ['Curious', 'Experimenting', 'Building']

export default function About() {
  return (
    <Section id="about" n="01" title="BEHIND THE SCREEN.">
      <div className="grid items-center gap-12 md:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <div className="relative mx-auto aspect-[4/5] w-[min(76vw,340px)] overflow-hidden rounded-t-[999px] rounded-b-3xl border border-white/10 bg-gradient-to-br from-violet/30 via-navy to-cyan/20">
            {profile.portrait
              ? <img src={asset(profile.portrait)} alt={`Portrait of ${profile.name}`} width={800} height={1000} loading="lazy" className="h-full w-full object-cover" />
              : <img src={asset('avatar.svg')} alt="Portrait placeholder showing the YUFZEE monogram" width={256} height={256} className="h-full w-full object-contain p-10 opacity-90" />}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="font-display text-2xl font-bold text-pearl md:text-3xl">{profile.name}</p>
          <div className="mt-5 space-y-4 text-lg">{profile.bio.map((b) => <p key={b}>{b}</p>)}</div>
          <ol aria-label="Personal journey in three words" className="relative mt-10 space-y-5 border-l border-white/15 pl-6">
            <motion.span aria-hidden="true" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease }} className="absolute -left-px top-0 h-full w-px origin-top bg-gradient-to-b from-violet via-cyan to-magenta" />
            {steps.map((s) => <li key={s} className="relative font-display text-xl font-bold text-pearl"><span aria-hidden="true" className="absolute -left-[1.95rem] top-2 h-2.5 w-2.5 rounded-full bg-cyan" />{s}</li>)}
          </ol>
        </Reveal>
      </div>
    </Section>
  )
}
