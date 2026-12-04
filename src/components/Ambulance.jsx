import { useId } from 'react'
import { motion } from 'framer-motion'

/** Side-view ambulance illustration in LIFE LONG livery. Faces right. */
export function AmbulanceSVG({ className = '', lights = true }) {
  const uid = useId().replace(/:/g, '')
  const id = (n) => `${n}-${uid}`
  const checks = []
  for (let x = 12, i = 0; x < 206; x += 11, i++) {
    // skip the gap between body and cab
    if (x > 152 && x < 160) continue
    checks.push(
      <rect key={x} x={x} y={i % 2 ? 54 : 59} width="11" height="5" fill={i % 2 ? '#e11d2e' : '#facc15'} />,
      <rect key={`b${x}`} x={x} y={i % 2 ? 59 : 54} width="11" height="5" fill={i % 2 ? '#facc15' : '#e11d2e'} />,
    )
  }
  return (
    <svg viewBox="-40 0 270 100" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id('amb-body')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e2e8f0" />
        </linearGradient>
        <linearGradient id={id('amb-beam')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fde68a" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fde68a" stopOpacity="0" />
        </linearGradient>
        <clipPath id={id('amb-clip')}>
          <path d="M10 22 Q10 18 14 18 L156 18 Q160 18 160 22 L160 30 L186 30 Q196 31 201 45 L207 58 Q209 62 209 66 L209 76 L10 76 Z" />
        </clipPath>
      </defs>

      {/* ground shadow */}
      <ellipse cx="110" cy="90" rx="105" ry="4" fill="#000" opacity="0.25" />

      {/* headlight beam */}
      {lights && (
        <polygon points="208,60 230,52 230,72" fill={`url(#${id('amb-beam')})`} className="animate-siren" />
      )}

      {/* body + cab */}
      <path
        d="M10 22 Q10 18 14 18 L156 18 Q160 18 160 22 L160 30 L186 30 Q196 31 201 45 L207 58 Q209 62 209 66 L209 76 L10 76 Z"
        fill={`url(#${id('amb-body')})`}
        stroke="#94a3b8"
        strokeWidth="1"
      />
      <g clipPath={`url(#${id('amb-clip')})`}>
        <rect x="10" y="47" width="200" height="3" fill="#e11d2e" />
        {checks}
      </g>

      {/* windows */}
      <path d="M166 35 L185 35 Q192 36 196 47 L198 52 L166 52 Z" fill="#1e3a5f" />
      <path d="M170 37 L180 37 L176 50 L170 50 Z" fill="#ffffff" opacity="0.18" />
      <rect x="132" y="25" width="22" height="16" rx="2" fill="#1e3a5f" />
      <line x1="160" y1="30" x2="160" y2="76" stroke="#94a3b8" strokeWidth="1" />

      {/* rear door line + handle */}
      <line x1="16" y1="22" x2="16" y2="74" stroke="#cbd5e1" strokeWidth="1" />

      {/* star of life */}
      <g transform="translate(110 33)">
        <circle r="9" fill="#e11d2e" />
        <g fill="#fff">
          <rect x="-1.6" y="-6" width="3.2" height="12" />
          <rect x="-1.6" y="-6" width="3.2" height="12" transform="rotate(60)" />
          <rect x="-1.6" y="-6" width="3.2" height="12" transform="rotate(-60)" />
        </g>
      </g>

      {/* side lettering */}
      <text x="24" y="40" fontFamily="Montserrat, sans-serif" fontWeight="900" fontStyle="italic" fontSize="12" fill="#0a1733">
        LIFE <tspan fill="#e11d2e">LONG</tspan>
      </text>

      {/* bumper + lights */}
      <rect x="6" y="72" width="205" height="5" rx="2" fill="#475569" />
      <rect x="203" y="58" width="6" height="5" rx="1" fill="#fde047" />
      <rect x="10" y="58" width="4" height="6" rx="1" fill="#e11d2e" />

      {/* roof light bars */}
      <g>
        <rect x="96" y="12" width="44" height="6" rx="2" fill="#334155" />
        <rect x="98" y="13" width="19" height="4" rx="1.5" fill="#ef4444" className={lights ? 'animate-flash-a' : ''} />
        <rect x="119" y="13" width="19" height="4" rx="1.5" fill="#3b82f6" className={lights ? 'animate-flash-b' : ''} />
        <rect x="166" y="25" width="16" height="5" rx="2" fill="#334155" />
        <rect x="167" y="26" width="7" height="3" rx="1" fill="#ef4444" className={lights ? 'animate-flash-a' : ''} />
        <rect x="174" y="26" width="7" height="3" rx="1" fill="#3b82f6" className={lights ? 'animate-flash-b' : ''} />
        {lights && (
          <>
            <circle cx="107" cy="14" r="12" fill="#ef4444" opacity="0.35" className="animate-flash-a" style={{ filter: 'blur(4px)' }} />
            <circle cx="129" cy="14" r="12" fill="#3b82f6" opacity="0.35" className="animate-flash-b" style={{ filter: 'blur(4px)' }} />
          </>
        )}
      </g>

      {/* wheels */}
      {[48, 176].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="78" r="13" fill="#0f172a" />
          <circle cx={cx} cy="78" r="12" fill="#1f2937" />
          <g className="animate-wheel" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <circle cx={cx} cy="78" r="6" fill="#cbd5e1" />
            <rect x={cx - 0.8} y="70" width="1.6" height="16" fill="#64748b" />
            <rect x={cx - 8} y="77.2" width="16" height="1.6" fill="#64748b" />
            <circle cx={cx} cy="78" r="2" fill="#475569" />
          </g>
        </g>
      ))}
    </svg>
  )
}

/**
 * A road strip where the ambulance drives in, pauses with lights flashing, and drives off.
 * `tone` switches between the dark hero road and the footer road.
 */
export function DrivingAmbulance({ tone = 'dark', className = '' }) {
  const timing = {
    duration: 8,
    times: [0, 0.32, 0.55, 1],
    ease: ['easeOut', 'linear', 'easeIn'],
    repeat: Infinity,
    repeatDelay: 1.2,
  }
  return (
    <div
      className={`relative h-24 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* road surface */}
      <div
        className={`absolute inset-x-0 bottom-0 h-9 ${
          tone === 'dark' ? 'bg-gradient-to-b from-[#111827] to-[#0b1220]' : 'bg-gradient-to-b from-[#1f2937] to-[#111827]'
        }`}
      >
        <div className="absolute inset-x-0 top-0 h-px bg-white/15" />
        <div
          className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 animate-road opacity-60"
          style={{
            backgroundImage: 'linear-gradient(90deg, #facc15 0 40px, transparent 40px 80px)',
            backgroundSize: '80px 3px',
          }}
        />
      </div>

      <motion.div
        className="absolute bottom-2 left-0 w-[180px] sm:w-[230px]"
        initial={{ x: '-40vw' }}
        animate={{ x: ['-40vw', '40vw', '40vw', '120vw'] }}
        transition={timing}
      >
        {/* speed lines while moving */}
        <motion.div
          className="absolute -left-10 top-1/3 space-y-2"
          animate={{ opacity: [1, 0, 0, 1] }}
          transition={timing}
        >
          <span className="block h-0.5 w-10 rounded-full bg-white/50" />
          <span className="ml-4 block h-0.5 w-8 rounded-full bg-white/35" />
          <span className="block h-0.5 w-12 rounded-full bg-white/25" />
        </motion.div>
        <motion.div animate={{ y: [0, -1.5, 0] }} transition={{ duration: 0.35, repeat: Infinity }}>
          <AmbulanceSVG className="w-full drop-shadow-[0_8px_12px_rgba(0,0,0,0.45)]" />
        </motion.div>
      </motion.div>
    </div>
  )
}
