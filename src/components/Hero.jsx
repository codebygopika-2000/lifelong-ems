import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView } from 'framer-motion'
import { CalendarCheck, Phone, ShieldCheck } from 'lucide-react'
import { BUSINESS, PHONES, PRIMARY_PHONE, telLink, waLink } from '../data/site'
import { LiveBadge, WhatsAppIcon, asset } from './ui'

const ease = [0.22, 1, 0.36, 1]
const up = (delay) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
})

function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  // Starts at the real value so it is never wrong if animation doesn't run.
  const [val, setVal] = useState(to)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.4, ease: 'easeOut', onUpdate: (v) => setVal(Math.round(v)) })
    return () => c.stop()
  }, [inView, to])
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  )
}

// Every figure here is a plain fact about the service, not a marketing claim.
const STATS = [
  { value: <><Counter to={24} />/7</>, label: 'Emergency availability' },
  { value: <Counter to={6} />, label: 'Ambulance types' },
  { value: <Counter to={3} />, label: 'Direct phone lines' },
]

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-navy-950 pt-[124px] text-white">
      {/* Background: blurred fleet photo + gradients + siren glow */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease }}
      >
        <img
          src={asset('images/lifelong-ambulances-1.jpg')}
          alt=""
          className="h-full w-full scale-110 object-cover opacity-30 blur-md"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900/90 to-navy-800/80" />
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 animate-siren rounded-full bg-emergency/30 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 animate-siren rounded-full bg-blue-500/25 blur-[120px] [animation-delay:1.2s]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      <div className="container-x relative grid items-center gap-12 pb-16 pt-10 sm:pb-24 lg:grid-cols-[1.1fr_0.9fr] lg:pt-16">
        <div>
          <motion.div {...up(0.1)}>
            <LiveBadge light />
          </motion.div>

          <motion.h1
            {...up(0.2)}
            className="mt-6 text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            24/7 EMERGENCY <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-red-400 via-emergency to-red-500 bg-clip-text text-transparent">
              AMBULANCE
            </span>{' '}
            SERVICES
          </motion.h1>

          <motion.p {...up(0.35)} className="mt-5 text-lg font-semibold text-white sm:text-xl">
            Your Safety. Our Priority. Always Ready to Respond.
          </motion.p>

          <motion.p {...up(0.45)} className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
            LIFE LONG Emergency Medical Service provides reliable ambulance transportation and emergency medical
            support in Parippally, Kollam and surrounding areas.
          </motion.p>

          <motion.div {...up(0.55)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={telLink(PRIMARY_PHONE.raw)} className="btn-red !py-4 text-base">
              <Phone className="h-5 w-5" /> Call Now
            </a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-wa !py-4 text-base">
              <WhatsAppIcon /> WhatsApp Enquiry
            </a>
            <a href="#enquiry" className="btn-ghost !py-4 text-base">
              <CalendarCheck className="h-5 w-5" /> Book an Ambulance
            </a>
          </motion.div>

          <motion.div {...up(0.7)} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
            {PHONES.map((p) => (
              <a key={p.raw} href={telLink(p.raw)} className="group flex items-center gap-2 font-semibold hover:text-white">
                <Phone className="h-4 w-4 text-emergency transition-transform group-hover:rotate-12" />
                {p.display}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Real LIFE LONG fleet photo */}
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-emergency/40 to-blue-500/30 blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-white p-2 shadow-2xl">
            <div className="overflow-hidden rounded-[1.35rem]">
              <motion.img
                src={asset('images/lifelong-ambulances-1.jpg')}
                alt="LIFE LONG ambulances at Parippally, Kollam"
                className="aspect-[16/10] w-full object-cover"
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="absolute -bottom-6 left-4 flex animate-floaty items-center gap-3 rounded-2xl bg-white px-4 py-3 text-navy-900 shadow-lift sm:left-6"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emergency text-white">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-extrabold">ICU · NICU · PICU</span>
              <span className="block text-xs text-slate-500">Oxygen available</span>
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats strip */}
      <div className="relative border-t border-white/10 bg-white/[0.03] backdrop-blur">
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
