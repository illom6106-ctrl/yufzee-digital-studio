import { Github, Instagram, Mail, type LucideIcon } from 'lucide-react'
import { social } from '../data/profile'
import { Reveal, Section } from './ui'

export default function Contact() {
  const items: [LucideIcon, string, string, string, boolean][] = [
    [Mail, 'Send an email', social.email, `mailto:${social.email}`, false],
    [Github, 'Explore GitHub', social.githubLabel, social.github, true],
    [Instagram, 'Visit Instagram', social.instagramLabel, social.instagram, true],
  ]
  return (
    <Section id="contact" n="10" title="LET'S CONNECT." sub="A personal space to say hello, talk technology or share ideas.">
      <ul className="grid gap-4 md:grid-cols-3">
        {items.map(([I, l, v, h, ext], i) => (
          <li key={l}><Reveal delay={i * 0.08}>
            <a href={h} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="group block rounded-3xl border border-white/10 bg-navy p-6 transition-colors hover:border-cyan/60">
              <I className="h-8 w-8 text-cyan" /><p className="mt-5 font-display text-xl font-bold text-pearl">{l}</p><p className="mt-1 break-all text-sm">{v}</p>
              {ext && <span className="sr-only">(opens in a new tab)</span>}
            </a></Reveal></li>
        ))}
      </ul>
    </Section>
  )
}
