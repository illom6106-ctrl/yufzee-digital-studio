import { useState, type ReactNode } from 'react'
import { ChevronDown, Github } from 'lucide-react'
import { jarvis } from '../data/projects'
import { asset } from '../data/profile'
import { btn, Reveal, Section } from './ui'

function Acc({ title, children, open: o = false }: { title: string; children: ReactNode; open?: boolean }) {
  const [open, setOpen] = useState(o)
  return (
    <div className="border-b border-white/10">
      <h3><button aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-14 w-full items-center justify-between text-left font-display text-lg font-bold text-pearl">{title}<ChevronDown className={`h-5 w-5 transition-transform ${open ? 'rotate-180' : ''}`} /></button></h3>
      {open && <div className="pb-5">{children}</div>}
    </div>
  )
}

export default function Jarvis() {
  return (
    <Section id="jarvis" n="04" title={`${jarvis.name} — ${jarvis.label}`} className="bg-navy/60">
      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <svg viewBox="0 0 400 260" role="img" aria-label="Abstract artwork of a code window for the JARVIS project" className="w-full rounded-3xl border border-white/10 bg-obs">
            <defs><linearGradient id="jg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#885CFF" /><stop offset="1" stopColor="#48DDF2" /></linearGradient></defs>
            <circle cx="320" cy="60" r="90" fill="url(#jg)" opacity=".25" />
            <rect x="30" y="34" width="340" height="192" rx="14" fill="#101426" stroke="#9DA5B8" strokeOpacity=".3" />
            {['#EC66CA', '#48DDF2', '#885CFF'].map((c, i) => <circle key={c} cx={52 + i * 16} cy="54" r="4.5" fill={c} />)}
            {[[52, 86, 120], [64, 108, 180], [64, 130, 90], [52, 152, 150], [64, 174, 200]].map(([x, y, w]) => <rect key={y} x={x} y={y} width={w} height="8" rx="4" fill="url(#jg)" opacity=".75" />)}
            <text x="30" y="250" fontFamily="JetBrains Mono,monospace" fontSize="12" fill="#9DA5B8">personal project · python</text>
          </svg>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="inline-block rounded-full bg-violet/25 px-3 py-1 font-mono text-xs text-pearl">PERSONAL DEVELOPMENT PROJECT</p>
          <p className="mt-4 text-lg">{jarvis.overview}</p>
          <div className="mt-4">
            <Acc title="Key development areas" open><ul className="grid gap-2 sm:grid-cols-2">{jarvis.areas.map((a) => <li key={a} className="rounded-xl border border-white/10 px-4 py-3 text-pearl">{a}</li>)}</ul></Acc>
            <Acc title="Development process"><ol className="flex flex-wrap items-center gap-2">{jarvis.process.map((p, i) => <li key={p} className="rounded-full bg-cyan/15 px-3 py-1.5 text-sm text-cyan">{i + 1}. {p}</li>)}</ol></Acc>
            <Acc title="Technical learning outcomes"><ul className="list-disc space-y-1 pl-5">{jarvis.outcomes.map((o) => <li key={o}>{o}</li>)}</ul></Acc>
            <Acc title="Screenshots">
              <div className="grid grid-cols-3 gap-2">{(jarvis.screenshots.length ? jarvis.screenshots : [0, 1, 2]).map((s, i) => typeof s === 'string'
                ? <img key={s} src={asset(s)} alt={`JARVIS screenshot ${i + 1}`} loading="lazy" width={400} height={300} className="aspect-[4/3] w-full rounded-xl object-cover" />
                : <div key={i} className="grid aspect-[4/3] place-items-center rounded-xl border border-dashed border-white/25 text-center text-xs">Screenshot to be added</div>)}</div>
            </Acc>
          </div>
          {jarvis.repo && <a href={jarvis.repo} target="_blank" rel="noopener noreferrer" className={`${btn} mt-6 border border-white/25 text-pearl`}><Github className="h-5 w-5" />View repository</a>}
        </Reveal>
      </div>
    </Section>
  )
}
