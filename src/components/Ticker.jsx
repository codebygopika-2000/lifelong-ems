import { Asterisk } from 'lucide-react'

const ITEMS = [
  '24/7 Emergency',
  'ICU Ambulance',
  'NICU Ambulance',
  'PICU Ambulance',
  'Oxygen Available',
  'AC & Non-AC',
  'Interstate Transport',
  'Mobile Mortuary',
  'Expert Medical Team',
]

/** Infinite scrolling strip of services. */
export default function Ticker({ tone = 'red' }) {
  const row = [...ITEMS, ...ITEMS]
  return (
    <div
      className={`relative overflow-hidden py-4 ${
        tone === 'red' ? 'bg-emergency text-white' : 'bg-navy-900 text-white'
      }`}
      aria-label="Our services"
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-6 whitespace-nowrap px-6 font-display text-base font-extrabold uppercase tracking-wider sm:text-lg"
            aria-hidden={i >= ITEMS.length}
          >
            {t}
            <Asterisk className="h-5 w-5 opacity-70" />
          </span>
        ))}
      </div>
    </div>
  )
}
