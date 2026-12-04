import { motion } from 'framer-motion'
import {
  Ambulance, Baby, Clock, Cross, Flower2, HeartPulse, MapPin, PhoneCall,
  Route, Smile, Snowflake, Stethoscope, Wind,
} from 'lucide-react'

const ICONS = {
  Ambulance, Baby, Clock, Cross, Flower2, HeartPulse, MapPin, PhoneCall,
  Route, Smile, Snowflake, Stethoscope, Wind,
}

export const asset = (path) => `${import.meta.env.BASE_URL}${path}`

/** Renders a lucide icon by name (names are kept in data/site.js). */
export function Icon({ name, ...props }) {
  const Cmp = ICONS[name] || Cross
  return <Cmp aria-hidden="true" {...props} />
}

export function WhatsAppIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.57-.49-.5-.67-.5h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.47 9.47 0 0 1-4.83-1.32l-.35-.2-3.6.94.97-3.5-.23-.37a9.44 9.44 0 0 1-1.45-5.04c0-5.22 4.25-9.47 9.48-9.47a9.4 9.4 0 0 1 6.7 2.78 9.4 9.4 0 0 1 2.77 6.7c0 5.23-4.25 9.48-9.47 9.48M20.1 3.9A11.33 11.33 0 0 0 12.05.55C5.77.55.66 5.66.66 11.94c0 2 .52 3.96 1.52 5.69L.57 23.45l5.95-1.56a11.36 11.36 0 0 0 5.52 1.4h.01c6.28 0 11.39-5.1 11.39-11.39 0-3.04-1.18-5.9-3.34-8.05" />
    </svg>
  )
}

export function InstagramIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

/** Badge mark based on the winged Star of Life logo on the business card. */
export function Logo({ light = false, compact = false }) {
  return (
    <span className="flex items-center gap-3">
      <svg viewBox="0 0 120 80" className={compact ? 'h-10 w-auto' : 'h-10 w-auto sm:h-12'} aria-hidden="true">
        {/* wings */}
        <g fill="#e11d2e">
          <path d="M42 34c-10-8-24-10-38-6 8 2 12 5 14 8-6 0-10 1-13 3 8 1 13 3 16 6-4 1-7 2-9 4 10 1 20-1 30-6z" />
          <path d="M78 34c10-8 24-10 38-6-8 2-12 5-14 8 6 0 10 1 13 3-8 1-13 3-16 6 4 1 7 2 9 4-10 1-20-1-30-6z" />
        </g>
        <circle cx="60" cy="40" r="27" fill="#0a1733" stroke="#e11d2e" strokeWidth="2.5" />
        <g fill="#ffffff">
          <rect x="56.5" y="24" width="7" height="32" rx="1.2" />
          <rect x="56.5" y="24" width="7" height="32" rx="1.2" transform="rotate(60 60 40)" />
          <rect x="56.5" y="24" width="7" height="32" rx="1.2" transform="rotate(-60 60 40)" />
        </g>
        <path d="M60 28v24" stroke="#0a1733" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M57.5 32c3.4 1.2 3.4 3.4 0 4.6s-3.4 3.4 0 4.6 3.4 3.4 0 4.6" fill="none" stroke="#0a1733" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <span className="leading-none">
        <span
          className={`block whitespace-nowrap font-display text-xl font-black italic tracking-wider sm:text-2xl ${light ? 'text-white' : 'text-navy-900'}`}
        >
          LIFE <span className="text-emergency">LONG</span>
        </span>
        {!compact && (
          <span className={`mt-1 hidden whitespace-nowrap text-[9px] font-bold sm:block tracking-[0.18em] sm:text-[10px] ${light ? 'text-white/70' : 'text-slate-500'}`}>
            EMERGENCY MEDICAL SERVICE
          </span>
        )}
      </span>
    </span>
  )
}

/** Fade + slide-up when scrolled into view. */
export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  )
}

export function SectionHeading({ eyebrow, title, text, light = false, center = true }) {
  return (
    <Reveal className={`mb-12 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      <span
        className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] ${
          light ? 'bg-white/10 text-red-300' : 'bg-emergency-soft text-emergency'
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
        {eyebrow}
      </span>
      <h2 className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl ${light ? 'text-white' : ''}`}>
        {title}
      </h2>
      {text && <p className={`mt-4 text-base sm:text-lg ${light ? 'text-white/70' : 'text-slate-600'}`}>{text}</p>}
    </Reveal>
  )
}

/** Live "24/7" indicator with a pulsing dot. */
export function LiveBadge({ light = false, label = '24/7 Emergency Service' }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider ${
        light ? 'bg-white/10 text-white ring-1 ring-white/20 backdrop-blur' : 'bg-emergency-soft text-emergency'
      }`}
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emergency" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emergency" />
      </span>
      {label}
    </span>
  )
}
