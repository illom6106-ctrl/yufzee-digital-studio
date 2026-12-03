import { ArrowUp } from 'lucide-react'
import { asset, social } from '../data/profile'
import { Reveal, wrap } from './ui'

export default function Footer() {
  const a = 'hover:text-cyan'
  return (
    <footer className="relative overflow-hidden border-t border-white/10 pb-10 pt-24">
      <div aria-hidden="true" className="absolute -bottom-40 left-1/2 h-80 w-[120%] -translate-x-1/2 rounded-full bg-gradient-to-r from-violet/30 via-cyan/20 to-magenta/30 blur-3xl" />
      <div className={`${wrap} relative`}>
        <Reveal>
          <p className="font-display text-[clamp(2rem,8vw,5.5rem)] font-extrabold leading-[1.02] text-pearl">THE JOURNEY IS STILL <span className="grad">IN PROGRESS.</span></p>
          <p className="mt-5 text-lg">Always learning. Always building. Always exploring.</p>
        </Reveal>
        <div className="mt-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div><img src={asset('logo.svg')} alt="YUFZEE" width={140} height={39} loading="lazy" className="h-9 w-auto" /><p className="mt-2 text-sm">Creative Developer</p></div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li><a className={a} href={`mailto:${social.email}`}>Email</a></li>
            <li><a className={a} href={`${asset('')}privacy-policy`}>Privacy Policy</a></li>
            <li><a className={a} href={social.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a className={a} href={social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
          </ul>
          <a href="#top" className="inline-flex min-h-12 items-center gap-2 self-start rounded-full border border-white/25 px-5 text-sm font-semibold text-pearl md:self-auto">Back to top<ArrowUp className="h-4 w-4" /></a>
        </div>
        <div className="mt-12 space-y-2 border-t border-white/10 pt-6 text-xs text-silver">
          <p>© 2026 YUFZEE DIGITAL STUDIO. All rights reserved.</p>
          <p>Original portfolio design, written content and original project presentation are the creator's work. Third-party trademarks, product names and licensed assets remain the property of their respective owners.</p>
          <p>Credits: Syne, Inter and JetBrains Mono (SIL Open Font License) via Google Fonts · Icons by Lucide (ISC) · Built with React, Vite, Tailwind CSS and Framer Motion.</p>
        </div>
      </div>
    </footer>
  )
}
