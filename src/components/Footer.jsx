import { motion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react'
import {
  BUSINESS, NAV_LINKS, PHONES, SERVICES, WHATSAPP_DISPLAY, mapsDirectionsUrl, telLink, waLink,
} from '../data/site'
import { InstagramIcon, WhatsAppIcon, asset } from './ui'
import { DrivingAmbulance } from './Ambulance'

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
})

function ColumnTitle({ children }) {
  return (
    <h4 className="mb-5 flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.25em] text-white">
      <span className="h-px w-6 bg-emergency" />
      {children}
    </h4>
  )
}

export default function Footer() {
  const tagline = `${BUSINESS.tagline} ✚ 24/7 EMERGENCY ✚ `
  return (
    <footer className="relative overflow-hidden bg-[#04070f] pb-24 text-white/65 md:pb-0">
      {/* soft glows */}
      <div className="pointer-events-none absolute -left-40 top-40 h-[420px] w-[420px] rounded-full bg-emergency/15 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-blue-600/10 blur-[140px]" />

      {/* Ambulance on the road */}
      <DrivingAmbulance tone="light" className="bg-gradient-to-b from-white to-slate-100" />

      {/* Call-to-action band */}
      <div className="container-x relative pt-14">
        <motion.div
          {...fade()}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emergency via-emergency to-emergency-dark p-8 shadow-glow sm:p-12"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border-[30px] border-white/10" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div className="flex items-center gap-5">
              <motion.img
                src={asset('images/logo-badge.png')}
                alt=""
                className="hidden h-20 w-auto drop-shadow-xl sm:block"
                animate={{ rotate: [0, -4, 4, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/80">Emergency? We’re ready</p>
                <h3 className="mt-2 text-2xl font-black text-white sm:text-4xl">Need an ambulance right now?</h3>
                <p className="mt-2 text-white/85">Call any of our lines, 24 hours a day, 7 days a week.</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              {PHONES.map((p) => (
                <a
                  key={p.raw}
                  href={telLink(p.raw)}
                  className="group flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-emergency transition hover:-translate-y-0.5 hover:bg-navy-950 hover:text-white"
                >
                  <Phone className="h-4 w-4 transition-transform group-hover:rotate-12" /> {p.display}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Giant moving tagline */}
      <div className="relative mt-14 overflow-hidden border-y border-white/5 py-6" aria-hidden="true">
        <div className="flex w-max animate-marquee-slow">
          {[0, 1].map((k) => (
            <span
              key={k}
              className="whitespace-nowrap pr-8 font-display text-5xl font-black italic tracking-tight text-transparent sm:text-7xl"
              style={{ WebkitTextStroke: '1.5px rgba(255,255,255,0.22)' }}
            >
              {tagline.repeat(3)}
            </span>
          ))}
        </div>
      </div>

      {/* Columns */}
      <div className="container-x relative grid gap-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
        <motion.div {...fade(0)} className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur">
          <div className="flex items-center gap-3">
            <img src={asset('images/logo-badge.png')} alt="" className="h-16 w-auto" />
            <img src={asset('images/logo-wordmark.png')} alt="LIFE LONG" className="h-6 w-auto" />
          </div>
          <p className="mt-2 text-[10px] font-bold tracking-[0.2em] text-white/50">EMERGENCY MEDICAL SERVICE</p>
          <p className="mt-5 text-sm leading-relaxed">
            Dependable ambulance transportation and emergency medical support from MCH, Parippally, Kollam.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white transition hover:-translate-y-1 hover:bg-gradient-to-br hover:from-[#f58529] hover:via-[#dd2a7b] hover:to-[#8134af]"
            >
              <InstagramIcon />
            </a>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white transition hover:-translate-y-1 hover:bg-whatsapp"
            >
              <WhatsAppIcon />
            </a>
            <a
              href={mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Directions on Google Maps"
              className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white transition hover:-translate-y-1 hover:bg-emergency"
            >
              <MapPin className="h-5 w-5" />
            </a>
          </div>
        </motion.div>

        <motion.div {...fade(0.08)} className="p-2 sm:p-4">
          <ColumnTitle>Explore</ColumnTitle>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm lg:grid-cols-1">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="group inline-flex items-center gap-1 transition hover:text-white">
                  {l.label}
                  <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div {...fade(0.16)} className="p-2 sm:p-4">
          <ColumnTitle>Services</ColumnTitle>
          <ul className="flex flex-wrap gap-2">
            {SERVICES.map((s) => (
              <li key={s.key}>
                <a
                  href="#services"
                  className="inline-block rounded-full border border-white/10 px-3 py-1.5 text-xs transition hover:border-emergency hover:bg-emergency hover:text-white"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div {...fade(0.24)} className="space-y-3">
          <ColumnTitle>Reach us</ColumnTitle>
          {PHONES.map((p) => (
            <a
              key={p.raw}
              href={telLink(p.raw)}
              className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-emergency/60 hover:bg-emergency/10"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emergency text-white transition-transform group-hover:rotate-12">
                <Phone className="h-4 w-4" />
              </span>
              <span>
                <span className="block font-bold text-white">{p.display}</span>
                <span className="block text-xs text-white/50">{p.label}</span>
              </span>
            </a>
          ))}
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-whatsapp/60 hover:bg-whatsapp/10"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-whatsapp text-white">
              <WhatsAppIcon />
            </span>
            <span>
              <span className="block font-bold text-white">{WHATSAPP_DISPLAY}</span>
              <span className="block text-xs text-white/50">WhatsApp enquiries</span>
            </span>
          </a>
          <p className="flex items-start gap-2 pt-2 text-sm">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emergency" /> {BUSINESS.address}
          </p>
          <p className="flex items-center gap-2 text-sm">
            <Clock className="h-4 w-4 text-emergency" /> Open 24 hours · 7 days
          </p>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} {BUSINESS.fullName}. All rights reserved.</p>
          <p className="font-display font-extrabold italic tracking-wider text-white/80">{BUSINESS.tagline}</p>
          <a
            href="#home"
            className="group flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-bold uppercase tracking-wider text-white transition hover:border-emergency hover:bg-emergency"
            aria-label="Back to top"
          >
            Back to top
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
    </footer>
  )
}
