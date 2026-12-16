import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { BudgetId } from './config/proposal'
import { noExtensions, type Extensions } from './lib/calc'

interface ProposalState {
  budget: BudgetId
  setBudget: (b: BudgetId) => void
  ext: Extensions
  setExt: (e: Extensions) => void
}

const Ctx = createContext<ProposalState | null>(null)

export function ProposalProvider({ children }: { children: ReactNode }) {
  const [budget, setBudget] = useState<BudgetId>('accelerate')
  const [ext, setExt] = useState<Extensions>(noExtensions)
  const value = useMemo(() => ({ budget, setBudget, ext, setExt }), [budget, ext])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useProposal() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useProposal buiten ProposalProvider')
  return v
}
