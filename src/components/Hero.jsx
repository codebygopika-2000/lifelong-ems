import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView } from 'framer-motion'
import { CalendarCheck, Phone, ShieldCheck } from 'lucide-react'
import { BUSINESS, PHONES, PRIMARY_PHONE, telLink, waLink } from '../data/site'
import { LiveBadge, WhatsAppIcon, asset } from './ui'
import { DrivingAmbulance } from './Ambulance'

const ease = [0.22, 1, 0.36, 1]
const up = (delay) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
})

const SLIDES = [
  { src: 'images/fleet/icu-ambulance-hero.webp', label: 'ICU-level ambulance' },
  { src: 'images/fleet/mobile-icu.webp', label: 'Mobile ICU' },
  { src: 'images/fleet/fleet-night-close.webp', label: 'Ready through the night' },
  { src: 'images/fleet/eeco-ambulance-lights.webp', label: 'Lights on, on the way' },
]

function Counter({ to }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  // Starts at the real value so it is never wrong if animation doesn't run.
  const [val, setVal] = useState(to)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.4, ease: 'easeOut', onUpdate: (v) => setVal(Math.round(v)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{val}</span>
}

// Every figure here is a plain fact about the service, not a marketing claim.
const STATS = [
  { value: <><Counter to={24} />/7</>, label: 'Emergency availability' },
  { value: <Counter to={6} />, label: 'Ambulance types' },
  { value: <Counter to={3} />, label: 'Direct phone lines' },
]

function Slideshow() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % SLIDES.length), 4500)
    return () => clearInterval(t)
  }, [])
  const slide = SLIDES[i]
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-emergency/50 to-blue-500/40 blur-2xl" />
      <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-navy-900 shadow-2xl">
        <div className="relative aspect-[4/5] overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.img
              key={slide.src}
              src={asset(slide.src)}
              alt={`LIFE LONG ambulance: ${slide.label}`}
              className="absolute inset-0 h-full w-full object-cover"
              initial={{ opacity: 0, scale: 1.15 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ opacity: { duration: 1.1 }, scale: { duration: 6, ease: 'easeOut' } }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5">
            <AnimatePresence mode="wait">
              <motion.p
                key={slide.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="font-display text-lg font-extrabold text-white"
              >
                {slide.label}
              </motion.p>
            </AnimatePresence>
            <div className="flex gap-1.5">
              {SLIDES.map((s, n) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => setI(n)}
                  aria-label={`Show photo ${n + 1}`}
                  className={`h-2 rounded-full transition-all duration-500 ${n === i ? 'w-6 bg-emergency' : 'w-2 bg-white/50 hover:bg-white'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute -left-3 top-8 flex animate-floaty items-center gap-3 rounded-2xl bg-white px-4 py-3 text-navy-900 shadow-lift sm:-left-8"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emergency text-white">
          <ShieldCheck className="h-5 w-5" />
        </span>
        <span className="leading-tight">
          <span className="block text-sm font-extrabold">ICU · NICU · PICU</span>
          <span className="block text-xs text-slate-500">Oxygen available</span>
        </span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, type: 'spring' }}
        className="absolute -right-3 bottom-20 rounded-2xl bg-emergency px-4 py-3 text-center text-white shadow-glow sm:-right-6"
      >
        <div className="font-display text-2xl font-black leading-none">24/7</div>
        <div className="mt-1 text-[10px] font-bold uppercase tracking-wider">On call</div>
      </motion.div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-navy-950 pt-[124px] text-white">
      {/* Background: gradients, siren glows, grid */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800" />
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 animate-siren rounded-full bg-emergency/30 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 top-1/3 h-96 w-96 animate-siren rounded-full bg-blue-500/25 blur-[120px] [animation-delay:1.2s]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      <div className="container-x relative grid items-center gap-14 pb-6 pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:pt-14">
        <div>
          <motion.div {...up(0.1)}>
            <LiveBadge light />
          </motion.div>

          <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {['24/7 EMERGENCY', 'AMBULANCE', 'SERVICES'].map((line, n) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className={`block ${n === 1 ? 'bg-gradient-to-r from-red-400 via-emergency to-red-500 bg-clip-text text-transparent' : ''}`}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.2 + n * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p {...up(0.6)} className="mt-5 text-lg font-semibold text-white sm:text-xl">
            Your Safety. Our Priority. Always Ready to Respond.
          </motion.p>

          <motion.p {...up(0.7)} className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
            LIFE LONG Emergency Medical Service provides reliable ambulance transportation and emergency medical
            support in Parippally, Kollam and surrounding areas.
          </motion.p>

          <motion.div {...up(0.8)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={telLink(PRIMARY_PHONE.raw)} className="btn-red relative overflow-hidden !py-4 text-base">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-white/20" />
              <Phone className="relative h-5 w-5" /> <span className="relative">Call Now</span>
            </a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-wa !py-4 text-base">
              <WhatsAppIcon /> WhatsApp Enquiry
            </a>
            <a href="#enquiry" className="btn-ghost !py-4 text-base">
              <CalendarCheck className="h-5 w-5" /> Book an Ambulance
            </a>
          </motion.div>

          <motion.div {...up(0.95)} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
            {PHONES.map((p) => (
              <a key={p.raw} href={telLink(p.raw)} className="group flex items-center gap-2 font-semibold hover:text-white">
                <Phone className="h-4 w-4 text-emergency transition-transform group-hover:rotate-12" />
                {p.display}
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 60, rotate: 2 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 0.3, ease }}
        >
          <Slideshow />
        </motion.div>
      </div>

      {/* Ambulance drives in, stops with lights flashing, drives away */}
      <DrivingAmbulance className="relative mt-4" />

      {/* Stats strip */}
      <div className="relative border-t border-white/10 bg-[#0b1220]">
        <div className="container-x grid grid-cols-3 divide-x divide-white/10 py-6">
          {STATS.map((s) => (
            <div key={s.label} className="px-2 text-center">
              <div className="font-display text-2xl font-black text-white sm:text-4xl">{s.value}</div>
              <div className="mt-1 text-[11px] font-medium uppercase tracking-wider text-white/60 sm:text-xs">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">{BUSINESS.tagline}</span>
    </section>
  )
}
