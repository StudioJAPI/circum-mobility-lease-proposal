import { motion, useReducedMotion } from 'framer-motion'
import { useState, type ReactNode } from 'react'
import { ChevronDown, Info } from 'lucide-react'
import { budgetOrder, budgets, type BudgetId } from '../config/proposal'
import { useProposal } from '../state'
import { adBudget, fmtEur } from '../lib/calc'

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

type Tone = 'paper' | 'white' | 'ink' | 'navy'
const toneClass: Record<Tone, string> = {
  paper: 'bg-paper text-ink',
  white: 'bg-white text-ink',
  ink: 'bg-ink text-white',
  navy: 'bg-navy text-white',
}

export function Section({
  id,
  tone = 'paper',
  children,
  className = '',
  label,
}: {
  id?: string
  tone?: Tone
  children: ReactNode
  className?: string
  label?: string
}) {
  return (
    <section id={id} aria-label={label} className={`relative py-20 sm:py-28 ${toneClass[tone]} ${className}`}>
      <div className="page">{children}</div>
    </section>
  )
}

export function Chapter({ no, title, dark = false }: { no: string; title: string; dark?: boolean }) {
  return (
    <div className={`mb-10 flex items-center gap-4 ${dark ? 'text-white/70' : 'text-mute'}`}>
      <span className={`font-display text-2xl leading-none ${dark ? 'text-lilac' : 'text-blue'}`}>{no}</span>
      <span className="h-px w-10 bg-current opacity-40" />
      <span className="eyebrow">{title}</span>
    </div>
  )
}

export function Note({ children, dark = false, className = '' }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <p
      className={`flex gap-2.5 border-l-2 pl-3 text-[13px] leading-relaxed ${
        dark ? 'border-lilac text-white/70' : 'border-blue text-mute'
      } ${className}`}
    >
      <Info aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0" />
      <span>{children}</span>
    </p>
  )
}

export function ConceptTag({ children = 'Advertentieconcept' }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center bg-zest px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-coal">
      {children}
    </span>
  )
}

export function BudgetSwitch({ dark = false, className = '' }: { dark?: boolean; className?: string }) {
  const { budget, setBudget } = useProposal()
  return (
    <div
      role="radiogroup"
      aria-label="Kies advertentiebudget"
      className={`no-print inline-flex border ${dark ? 'border-white/25' : 'border-ink/15'} p-1 ${className}`}
    >
      {budgetOrder.map((id: BudgetId) => {
        const active = budget === id
        return (
          <button
            key={id}
            role="radio"
            aria-checked={active}
            onClick={() => setBudget(id)}
            className={`px-4 py-2 text-sm font-semibold transition-colors ${
              active ? (dark ? 'bg-white text-ink' : 'bg-ink text-white') : dark ? 'text-white/70 hover:text-white' : 'text-mute hover:text-ink'
            }`}
          >
            {budgets[id].name}
            <span className="ml-2 font-normal opacity-70">{fmtEur(adBudget(id))}</span>
          </button>
        )
      })}
    </div>
  )
}

export function Expand({ title, children, dark = false }: { title: string; children: ReactNode; dark?: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`border-t ${dark ? 'border-white/15' : 'border-line'}`}>
      <button
        className="no-print flex w-full items-center justify-between py-3 text-left text-sm font-semibold"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {title}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      <p className="print-only py-2 text-sm font-semibold">{title}</p>
      <div className={`${open ? 'block' : 'hidden'} print:block pb-4 text-sm leading-relaxed ${dark ? 'text-white/75' : 'text-mute'}`}>
        {children}
      </div>
    </div>
  )
}

export function Stat({ value, label, dark = false }: { value: ReactNode; label: string; dark?: boolean }) {
  return (
    <div>
      <div className={`num font-display text-4xl sm:text-5xl leading-none ${dark ? 'text-white' : 'text-ink'}`}>{value}</div>
      <div className={`mt-2 text-xs uppercase tracking-[0.14em] ${dark ? 'text-white/60' : 'text-mute'}`}>{label}</div>
    </div>
  )
}
