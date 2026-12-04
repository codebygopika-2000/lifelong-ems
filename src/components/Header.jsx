import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Clock, Menu, MapPin, Phone, X } from 'lucide-react'
import { BUSINESS, NAV_LINKS, PHONES, PRIMARY_PHONE, telLink } from '../data/site'
import { InstagramIcon, Logo } from './ui'
import { AmbulanceSVG } from './Ambulance'

function useActiveSection() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])
  return active
}

/** Scroll progress line with a small ambulance driving along it. */
function ScrollRoad() {
  const { scrollYProgress } = useScroll()
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })
  const left = useTransform(p, (v) => `calc(${v * 100}% - ${v * 46}px)`)
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-slate-200/60" aria-hidden="true">
      <motion.div className="h-full origin-left bg-gradient-to-r from-emergency to-red-400" style={{ scaleX: p }} />
      <motion.div className="absolute -top-[17px] w-[46px]" style={{ left }}>
        <AmbulanceSVG className="w-full" />
      </motion.div>
    </div>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Emergency contact strip */}
      <div
        className={`overflow-hidden bg-navy-950 text-white transition-all duration-300 ${
          scrolled ? 'max-h-0 lg:max-h-0' : 'max-h-20'
        }`}
      >
        <div className="container-x flex items-center justify-between gap-4 py-2 text-xs sm:text-[13px]">
          <div className="flex items-center gap-2 font-semibold">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emergency" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emergency" />
            </span>
            <span className="hidden sm:inline">24/7 Emergency:</span>
            <span className="flex flex-wrap gap-x-3">
              {PHONES.map((p, i) => (
                <a
                  key={p.raw}
                  href={telLink(p.raw)}
                  className={`hover:text-red-300 ${i > 0 ? 'hidden md:inline' : ''}`}
                >
                  {p.display}
                </a>
              ))}
            </span>
          </div>
          <div className="hidden items-center gap-5 text-white/70 lg:flex">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> {BUSINESS.addressShort}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" /> Open 24 hours, 7 days
            </span>
          </div>
          <a
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-white/80 hover:text-white"
            aria-label="LIFE LONG on Instagram"
          >
            <InstagramIcon className="h-4 w-4" />
            <span className="hidden sm:inline">{BUSINESS.instagramHandle}</span>
          </a>
        </div>
      </div>

      {/* Main navigation */}
      <nav
        className={`relative transition-all duration-300 ${
          scrolled ? 'bg-white/95 shadow-card backdrop-blur-md' : 'bg-white/90 backdrop-blur'
        }`}
        aria-label="Main"
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-4">
          <a href="#home" className="shrink-0 xl:mr-4" aria-label="LIFE LONG Emergency Medical Service – home">
            <Logo />
          </a>

          <ul className="hidden items-center xl:flex">
            {NAV_LINKS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`relative whitespace-nowrap rounded-full px-2 py-2 text-[13px] font-semibold transition-colors ${
                    active === id ? 'text-emergency' : 'text-navy-900 hover:text-emergency'
                  }`}
                >
                  {label}
                  {active === id && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-emergency"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-navy-900 transition hover:bg-emergency-soft hover:text-emergency sm:flex xl:hidden"
            >
              <InstagramIcon />
            </a>
            <a href={telLink(PRIMARY_PHONE.raw)} className="btn-navy hidden !px-4 !py-2.5 md:inline-flex xl:hidden" aria-label={`Call ${PRIMARY_PHONE.display}`}>
              <Phone className="h-4 w-4" /> Call
            </a>
            <a href="#enquiry" className="btn-red whitespace-nowrap !px-4 !py-2.5 text-xs sm:!px-5 sm:text-sm">
              <span className="sm:hidden">Book</span>
              <span className="hidden sm:inline">Book an Ambulance</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-900 text-white sm:h-11 sm:w-11 xl:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
        <ScrollRoad />
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-navy-950/60 backdrop-blur-sm xl:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="fixed inset-y-0 right-0 z-50 flex w-[86%] max-w-sm flex-col bg-white shadow-lift xl:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
            >
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <Logo compact />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-navy-900"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ul className="flex-1 overflow-y-auto px-3 py-4">
                {NAV_LINKS.map(({ id, label }, i) => (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.1 }}
                  >
                    <a
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3.5 font-semibold ${
                        active === id ? 'bg-emergency-soft text-emergency' : 'text-navy-900 hover:bg-slate-50'
                      }`}
                    >
                      {label}
                      <span className="text-slate-300">→</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="space-y-3 border-t border-slate-100 p-5">
                {PHONES.map((p) => (
                  <a key={p.raw} href={telLink(p.raw)} className="flex items-center gap-3 font-bold text-navy-900">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emergency text-white">
                      <Phone className="h-4 w-4" />
                    </span>
                    {p.display}
                  </a>
                ))}
                <a href="#enquiry" onClick={() => setOpen(false)} className="btn-red mt-2 w-full">
                  Book an Ambulance
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
