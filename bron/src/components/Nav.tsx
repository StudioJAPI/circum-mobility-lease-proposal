import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { CircumLogo, JapiLogo } from './Logos'

export const navItems = [
  { id: 'introductie', label: 'Introductie' },
  { id: 'groeikansen', label: 'Groeikansen' },
  { id: 'doelgroepen', label: 'Doelgroepen' },
  { id: 'strategie', label: 'Strategie' },
  { id: 'campagnes', label: 'Campagnes' },
  { id: 'prognoses', label: 'Prognoses' },
  { id: 'tracking', label: 'Tracking' },
  { id: 'groeiplan', label: 'Groeiplan' },
  { id: 'investering', label: 'Investering' },
]

export function Nav() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('introductie')

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    navItems.forEach((n) => {
      const el = document.getElementById(n.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  return (
    <nav className="no-print fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/95 backdrop-blur-sm" aria-label="Hoofdnavigatie">
      <div className="page flex h-[68px] items-center justify-between gap-6">
        <a href="#introductie" className="flex items-center gap-3" aria-label="Naar het begin">
          <JapiLogo className="h-10 w-auto -my-1" />
          <span className="text-mute" aria-hidden>
            ×
          </span>
          <CircumLogo />
        </a>
        <ul className="hidden items-center gap-1 xl:flex">
          {navItems.slice(0, -1).map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                className={`px-2.5 py-2 text-[13px] font-medium transition-colors ${active === n.id ? 'text-blue' : 'text-ink/70 hover:text-ink'}`}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href="#vergelijking" className="btn-primary hidden !py-2.5 sm:inline-flex">
            Investering
          </a>
          <button className="p-2 xl:hidden" aria-label={open ? 'Menu sluiten' : 'Menu openen'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      <motion.div className="h-[2px] origin-left bg-blue" style={{ scaleX }} aria-hidden />
      {open && (
        <div className="border-t border-ink/10 bg-paper xl:hidden">
          <ul className="page grid grid-cols-2 gap-x-4 py-4 sm:grid-cols-3">
            {navItems.map((n, i) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)} className="flex items-baseline gap-2 py-2.5 text-[15px] font-medium">
                  <span className="font-display text-xs text-blue">{String(i + 1).padStart(2, '0')}</span>
                  {n.label}
                </a>
              </li>
            ))}
            <li className="col-span-full pt-2 sm:hidden">
              <a href="#vergelijking" onClick={() => setOpen(false)} className="btn-primary w-full justify-center">
                Naar de investeringsvergelijking
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}
