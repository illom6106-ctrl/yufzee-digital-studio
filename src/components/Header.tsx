import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { asset } from '../data/profile'
import { wrap } from './ui'

const links: [string, string][] = [['About', '#about'], ['Skills', '#skills'], ['JARVIS', '#jarvis'], ['Projects', '#work'], ['Journey', '#journey'], ['Contact', '#contact']]
const ids = ['top', 'about', 'mindset', 'skills', 'jarvis', 'work', 'experience', 'journey', 'principles', 'beyond', 'contact']

export default function Header() {
  const [open, setOpen] = useState(false), [active, setActive] = useState('top')
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  useEffect(() => {
    const o = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach((i) => { const el = document.getElementById(i); if (el) o.observe(el) })
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    return () => { o.disconnect(); window.removeEventListener('keydown', k) }
  }, [])
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-obs/75 backdrop-blur-lg">
        <motion.div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-violet via-cyan to-magenta" style={{ scaleX: bar }} />
        <nav aria-label="Main" className={`${wrap} flex h-16 items-center justify-between`}>
          <a href="#top" aria-label="YUFZEE — home"><img src={asset('logo.svg')} alt="YUFZEE" width={140} height={39} className="h-9 w-auto" /></a>
          <ul className="hidden items-center gap-7 text-sm md:flex">{links.map(([l, h]) => <li key={h}><a href={h} className="transition-colors hover:text-cyan">{l}</a></li>)}</ul>
          <button className="grid h-12 w-12 place-items-center md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </nav>
        <AnimatePresence>
          {open && <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} id="mobile-navigation" className="overflow-hidden bg-navy px-5 pb-4 md:hidden">
            {links.map(([l, h]) => <li key={h}><a href={h} onClick={() => setOpen(false)} className="block border-b border-white/10 py-4 font-display text-xl font-bold text-pearl">{l}</a></li>)}
          </motion.ul>}
        </AnimatePresence>
      </header>
      <ul aria-label="Section progress" className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 lg:flex">
        {ids.map((i) => <li key={i}><a href={`#${i}`} aria-label={`Go to ${i}`} aria-current={active === i} className={`block h-2.5 w-2.5 rounded-full transition-all ${active === i ? 'scale-125 bg-cyan' : 'bg-silver/40 hover:bg-silver'}`} /></li>)}
      </ul>
    </>
  )
}
