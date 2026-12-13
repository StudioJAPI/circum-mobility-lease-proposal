import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { CircumLogo, JapiLogo } from './Logos'
import { competitor } from '../config/proposal'

const items = [
  { id: 'doel', label: 'Doel' },
  { id: 'doelgroep', label: 'Doelgroep' },
  { id: 'campagne', label: 'Campagne' },
  { id: 'kanalen', label: 'Kanalen' },
  { id: 'meten', label: 'Meten' },
  { id: 'resultaat', label: 'Resultaat' },
  { id: 'investering', label: 'Investering' },
  { id: 'seo-geo', label: 'SEO & GEO' },
  ...(competitor.enabled ? [{ id: 'vergelijking', label: 'Vergelijking' }] : []),
]

export function Nav() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    items.forEach((n) => {
      const el = document.getElementById(n.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  return (
    <nav className="no-print fixed inset-x-0 top-0 z-50 bg-paper/95 backdrop-blur-sm" aria-label="Hoofdnavigatie">
      <div className="page flex h-[72px] items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3" aria-label="Naar het begin">
          <CircumLogo className="h-6 w-auto sm:h-7" />
          <span className="text-mute" aria-hidden>×</span>
          <JapiLogo className="h-10 w-auto" />
        </a>
        <ul className="hidden items-center gap-0.5 xl:flex">
          {items.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className={`rounded-full px-2.5 py-2 text-[14px] transition-colors ${active === n.id ? 'text-blue' : 'text-ink hover:text-blue'}`}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href="#investering" className="btn-primary hidden !py-2.5 sm:inline-flex">Bekijk de investering</a>
          <button className="p-2 xl:hidden" aria-label={open ? 'Menu sluiten' : 'Menu openen'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      <motion.div className="h-[3px] origin-left bg-blue" style={{ scaleX }} aria-hidden />
      {open && (
        <div className="bg-paper xl:hidden">
          <ul className="page grid grid-cols-2 gap-x-4 py-4">
            {items.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block py-2.5 text-base">{n.label}</a>
              </li>
            ))}
            <li className="col-span-full pt-2 sm:hidden">
              <a href="#investering" onClick={() => setOpen(false)} className="btn-primary w-full">Bekijk de investering</a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}
