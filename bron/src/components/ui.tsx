import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Info } from 'lucide-react'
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
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

type Tone = 'paper' | 'white' | 'blue' | 'ink'
const toneClass: Record<Tone, string> = {
  paper: 'bg-paper text-ink',
  white: 'bg-white text-ink',
  blue: 'bg-blue text-white',
  ink: 'bg-ink text-white',
}

export function Section({ id, tone = 'paper', children, className = '', label }: { id?: string; tone?: Tone; children: ReactNode; className?: string; label?: string }) {
  return (
    <section id={id} aria-label={label} className={`relative py-20 sm:py-24 ${toneClass[tone]} ${className}`}>
      <div className="page">{children}</div>
    </section>
  )
}

/** Hoofdstuklabel: nummer en titel, zonder streep. */
export function Kicker({ no, children, light = false }: { no?: string; children: ReactNode; light?: boolean }) {
  return (
    <p className={`mb-5 text-sm font-semibold ${light ? 'text-sun' : 'text-blue'}`}>
      {no && <span className="mr-2 opacity-70">{no}</span>}
      {children}
    </p>
  )
}

export function Note({ children, light = false, className = '' }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <p className={`flex gap-2 text-[13px] leading-relaxed ${light ? 'text-white/70' : 'text-mute'} ${className}`}>
      <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{children}</span>
    </p>
  )
}

export function BudgetSwitch({ light = false, className = '' }: { light?: boolean; className?: string }) {
  const { budget, setBudget } = useProposal()
  return (
    <div role="radiogroup" aria-label="Kies advertentiebudget" className={`no-print inline-flex rounded-full p-1 ${light ? 'bg-white/15' : 'bg-white shadow-sm'} ${className}`}>
      {budgetOrder.map((id: BudgetId) => {
        const active = budget === id
        return (
          <button
            key={id}
            role="radio"
            aria-checked={active}
            onClick={() => setBudget(id)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              active ? (light ? 'bg-white text-blue' : 'bg-blue text-white') : light ? 'text-white/85 hover:text-white' : 'text-mute hover:text-ink'
            }`}
          >
            {budgets[id].name}
            <span className="ml-1.5 opacity-75">{fmtEur(adBudget(id))}</span>
          </button>
        )
      })}
    </div>
  )
}

export function Fictive({ children = 'Voorbeeld met fictieve cijfers' }: { children?: ReactNode }) {
  return <span className="inline-flex rounded-full bg-sun px-3 py-1 text-xs font-semibold text-ink">{children}</span>
}
