/**
 * Grafische beeldcomposities (lijnillustraties).
 * Deze dienen als beeldrichting binnen het voorstel. Definitieve campagnes gebruiken
 * professionele fotografie of eigen beeldmateriaal van Circum Mobility Lease.
 */
type P = { className?: string; dark?: boolean }

const stroke = (dark?: boolean) => (dark ? 'rgba(255,255,255,0.55)' : 'rgba(11,20,38,0.55)')

function Car({ x, y, r = 0, fill, line }: { x: number; y: number; r?: number; fill: string; line: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <rect x={-13} y={-25} width={26} height={50} rx={7} fill={fill} stroke={line} strokeWidth={1.2} />
      <rect x={-9} y={-14} width={18} height={10} rx={2} fill="none" stroke={line} strokeWidth={1} />
      <rect x={-9} y={8} width={18} height={8} rx={2} fill="none" stroke={line} strokeWidth={1} />
    </g>
  )
}

function Van({ x, y, fill, line }: { x: number; y: number; fill: string; line: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-15} y={-34} width={30} height={68} rx={4} fill={fill} stroke={line} strokeWidth={1.2} />
      <rect x={-11} y={-28} width={22} height={9} rx={2} fill="none" stroke={line} strokeWidth={1} />
      <line x1={-15} y1={-14} x2={15} y2={-14} stroke={line} strokeWidth={1} />
    </g>
  )
}

/** Bovenaanzicht van een zakelijk wagenpark met één uitgelichte keuze. */
export function FleetScene({ className = '', dark = true }: P) {
  const line = stroke(dark)
  const muted = dark ? 'rgba(255,255,255,0.04)' : 'rgba(11,20,38,0.03)'
  const cols = 9
  return (
    <svg viewBox="0 0 640 420" className={className} role="img" aria-label="Illustratie: bovenaanzicht van een zakelijk wagenpark">
      <defs>
        <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke={dark ? 'rgba(255,255,255,0.06)' : 'rgba(11,20,38,0.06)'} strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="420" fill="url(#grid)" />
      {[0, 1].map((row) =>
        Array.from({ length: cols }).map((_, i) => {
          const x = 70 + i * 62
          const y = row === 0 ? 92 : 300
          return (
            <g key={`${row}-${i}`}>
              <line x1={x - 31} y1={y - 40} x2={x - 31} y2={y + 40} stroke={line} strokeWidth={1} opacity={0.6} />
              {(row + i) % 4 === 3 ? null : row === 1 && i % 3 === 1 ? (
                <Van x={x} y={y} fill={muted} line={line} />
              ) : (
                <Car x={x} y={y} fill={muted} line={line} />
              )}
            </g>
          )
        }),
      )}
      <path d="M0 196 H640 M0 204 H640" stroke={line} strokeWidth={1} opacity={0.5} />
      <path d="M20 200 H620" stroke={dark ? 'rgba(255,255,255,0.35)' : 'rgba(11,20,38,0.35)'} strokeDasharray="14 12" strokeWidth={1.4} />
      <path d="M-10 260 C 160 260, 230 200, 380 200 S 560 120, 660 110" fill="none" stroke="#A489FD" strokeWidth={2} />
      <Car x={380} y={200} r={90} fill="#2453D6" line="#ffffff" />
      <circle cx={380} cy={200} r={46} fill="none" stroke="#F8FF63" strokeWidth={1.4} strokeDasharray="3 5" />
    </svg>
  )
}

/** Ondernemer aan een bureau die opties vergelijkt (abstract). */
export function DeskScene({ className = '', dark = false }: P) {
  const line = stroke(dark)
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label="Illustratie: zakelijke beslisser vergelijkt mogelijkheden">
      <rect x="40" y="200" width="320" height="6" fill={line} opacity={0.5} />
      <rect x="120" y="100" width="160" height="100" fill="none" stroke={line} strokeWidth="1.4" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={134 + i * 48} y={116} width={38} height={60} fill={i === 1 ? '#2453D6' : 'none'} stroke={i === 1 ? '#2453D6' : line} strokeWidth="1.2" />
          <line x1={140 + i * 48} y1={186} x2={166 + i * 48} y2={186} stroke={line} />
        </g>
      ))}
      <circle cx="320" cy="120" r="16" fill="none" stroke={line} strokeWidth="1.4" />
      <path d="M296 200 C 296 160, 344 160, 344 200" fill="none" stroke={line} strokeWidth="1.4" />
      <path d="M60 196 h40 v-30 h-40z" fill="none" stroke={line} />
      <path d="M163 146 l6 6 l12 -14" stroke="#F8FF63" strokeWidth="3" fill="none" />
    </svg>
  )
}

/** Persoonlijk adviesgesprek: twee personen aan tafel. */
export function MeetingScene({ className = '', dark = false }: P) {
  const line = stroke(dark)
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label="Illustratie: persoonlijk adviesgesprek">
      <ellipse cx="200" cy="200" rx="120" ry="22" fill="none" stroke={line} strokeWidth="1.4" />
      <circle cx="110" cy="120" r="18" fill="none" stroke={line} strokeWidth="1.4" />
      <path d="M80 196 C 80 150, 140 150, 140 196" fill="none" stroke={line} strokeWidth="1.4" />
      <circle cx="290" cy="120" r="18" fill="#2453D6" />
      <path d="M260 196 C 260 150, 320 150, 320 196" fill="#2453D6" />
      <rect x="172" y="184" width="56" height="10" fill="#A489FD" />
      <path d="M150 90 q50 -40 100 0" fill="none" stroke="#A489FD" strokeDasharray="4 6" strokeWidth="1.4" />
    </svg>
  )
}

/** Bedrijfswagen in zijaanzicht. */
export function VanScene({ className = '', dark = false }: P) {
  const line = stroke(dark)
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label="Illustratie: bedrijfswagen">
      <line x1="20" y1="222" x2="380" y2="222" stroke={line} strokeWidth="1.4" />
      <path d="M70 210 V120 H250 L300 160 H330 V210 Z" fill={dark ? 'rgba(255,255,255,0.05)' : '#fff'} stroke={line} strokeWidth="1.6" />
      <path d="M255 126 L290 158 H255 Z" fill="none" stroke={line} />
      <rect x="70" y="150" width="180" height="22" fill="#2453D6" />
      <circle cx="120" cy="212" r="18" fill={dark ? '#0B1426' : '#F4F2ED'} stroke={line} strokeWidth="1.6" />
      <circle cx="290" cy="212" r="18" fill={dark ? '#0B1426' : '#F4F2ED'} stroke={line} strokeWidth="1.6" />
      <path d="M20 240 h120" stroke="#A489FD" strokeWidth="2" />
    </svg>
  )
}

/** Directeur / ondernemer in een zakelijke context (abstract). */
export function LeaderScene({ className = '', dark = false }: P) {
  const line = stroke(dark)
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label="Illustratie: ondernemer in zakelijke omgeving">
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={40 + i * 66} y={40} width={56} height={170} fill="none" stroke={line} opacity={0.35} />
      ))}
      <circle cx="200" cy="118" r="24" fill="#0B1426" />
      <path d="M150 250 C 150 172, 250 172, 250 250" fill="#0B1426" />
      <path d="M192 166 l8 30 l8 -30" fill="#2453D6" />
      <line x1="20" y1="250" x2="380" y2="250" stroke={line} />
    </svg>
  )
}

/** Overzicht / documenten / kosten. */
export function FinanceScene({ className = '', dark = false }: P) {
  const line = stroke(dark)
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label="Illustratie: kosten en voorwaarden vergelijken">
      <rect x="90" y="60" width="140" height="180" fill="#fff" stroke={line} strokeWidth="1.4" />
      <rect x="170" y="80" width="140" height="180" fill="#fff" stroke={line} strokeWidth="1.4" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1="186" y1={110 + i * 20} x2={i % 2 ? 270 : 294} y2={110 + i * 20} stroke={line} />
      ))}
      <rect x="186" y="222" width="64" height="18" fill="#2453D6" />
      <path d="M300 70 l30 -30" stroke="#A489FD" strokeWidth="2" />
      <circle cx="334" cy="36" r="8" fill="#F8FF63" />
    </svg>
  )
}
