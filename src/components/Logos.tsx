import { useState } from 'react'
import { client } from '../config/proposal'

export function JapiLogo({ className = 'h-9 w-auto' }: { className?: string }) {
  return <img src={`${import.meta.env.BASE_URL}brand/studio-japi-logo.png`} alt="Studio JAPI" className={className} width={500} height={500} />
}

/**
 * Logo Circum Mobility Lease.
 * Het officiële logobestand (Circum_weblogo_blauw) kon tijdens de analyse niet worden
 * gedownload. Plaats het bestand als /public/brand/circum-logo.png; tot die tijd wordt
 * een neutrale woordweergave van de bedrijfsnaam getoond (geen nagemaakt logo).
 */
export function CircumLogo({ dark = false, className = '' }: { dark?: boolean; className?: string }) {
  const [failed, setFailed] = useState(!client.logoAvailable)
  if (!failed) {
    return (
      <img
        src={`${import.meta.env.BASE_URL}brand/${dark ? 'circum-logo-wit.png' : 'circum-logo.png'}`}
        alt="Circum Mobility Lease"
        className={`h-7 w-auto ${className}`}
        onError={() => setFailed(true)}
      />
    )
  }
  return (
    <span className={`inline-flex flex-col leading-none ${className}`} aria-label="Circum Mobility Lease">
      <span className={`text-[17px] font-semibold tracking-tight ${dark ? 'text-white' : 'text-ink'}`}>Circum</span>
      <span className={`mt-0.5 text-[9px] font-medium uppercase tracking-[0.22em] ${dark ? 'text-white/60' : 'text-mute'}`}>
        Mobility Lease
      </span>
    </span>
  )
}
