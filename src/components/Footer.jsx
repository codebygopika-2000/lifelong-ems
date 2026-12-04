import { MapPin, Phone } from 'lucide-react'
import { BUSINESS, NAV_LINKS, PHONES, SERVICES, WHATSAPP_DISPLAY, mapsDirectionsUrl, telLink, waLink } from '../data/site'
import { InstagramIcon, LiveBadge, Logo, WhatsAppIcon } from './ui'

export default function Footer() {
  return (
    <footer className="bg-navy-950 pb-24 text-white/70 md:pb-0">
      <div className="bg-gradient-to-r from-emergency-dark via-emergency to-emergency-dark py-4 text-center">
        <p className="font-display text-lg font-black italic tracking-[0.15em] text-white sm:text-xl">
          {BUSINESS.tagline}
        </p>
      </div>

      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-5 text-sm leading-relaxed">
            Dependable ambulance transportation and emergency medical support from MCH, Parippally, Kollam: ICU,
            NICU, PICU, AC, Non-AC and basic ambulances, interstate transport and mobile mortuary.
          </p>
          <div className="mt-5">
            <LiveBadge light />
          </div>
          <div className="mt-5 flex gap-3">
            <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-gradient-to-br hover:from-[#f58529] hover:to-[#8134af]">
              <InstagramIcon />
            </a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-whatsapp">
              <WhatsAppIcon />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-sans text-sm font-bold uppercase tracking-[0.2em] text-white">Quick Links</h4>
          <ul className="mt-5 space-y-2.5 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="transition hover:pl-1 hover:text-white">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-sans text-sm font-bold uppercase tracking-[0.2em] text-white">Our Services</h4>
          <ul className="mt-5 space-y-2.5 text-sm">
            {SERVICES.map((s) => (
              <li key={s.key}>
                <a href="#services" className="transition hover:pl-1 hover:text-white">{s.title}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-sans text-sm font-bold uppercase tracking-[0.2em] text-white">Contact</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {PHONES.map((p) => (
              <li key={p.raw}>
                <a href={telLink(p.raw)} className="flex items-center gap-2 font-semibold text-white hover:text-red-300">
                  <Phone className="h-4 w-4 text-emergency" /> {p.display}
                </a>
              </li>
            ))}
            <li>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
                <WhatsAppIcon className="h-4 w-4 text-whatsapp" /> WhatsApp: {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
                <InstagramIcon className="h-4 w-4 text-pink-400" /> {BUSINESS.instagramHandle}
              </a>
            </li>
            <li>
              <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 hover:text-white">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emergency" /> {BUSINESS.address}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} {BUSINESS.fullName}. All rights reserved.</p>
          <p>Available 24 hours a day, 7 days a week.</p>
        </div>
      </div>
    </footer>
  )
}
