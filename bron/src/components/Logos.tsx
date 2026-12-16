const base = import.meta.env.BASE_URL

export function JapiLogo({ className = 'h-10 w-auto' }: { className?: string }) {
  return <img src={`${base}brand/studio-japi-logo.svg`} alt="Studio JAPI" className={`rounded-md ${className}`} width={1500} height={1050} />
}

export function CircumLogo({ light = false, className = 'h-6 w-auto' }: { light?: boolean; className?: string }) {
  return (
    <img
      src={`${base}brand/${light ? 'circum-logo-wit.png' : 'circum-logo.png'}`}
      alt="Circum Mobility Lease"
      className={className}
      width={800}
      height={174}
    />
  )
}

export function CircumMark({ className = 'h-24 w-24' }: { className?: string }) {
  return <img src={`${base}brand/circum-beeldmerk.png`} alt="" aria-hidden className={className} width={400} height={400} />
}
