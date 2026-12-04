import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { BUSINESS, PHONES, mapsDirectionsUrl, mapsEmbedUrl, telLink, waLink } from '../data/site'
import { InstagramIcon, LiveBadge, Reveal, SectionHeading, WhatsAppIcon, asset } from './ui'

export default function Contact() {
  return (
    <section id="contact" className="section bg-slate-50">
      <div className="container-x">
        <SectionHeading
          eyebrow="Contact Us"
          title={<>We’re here <span className="text-emergency">24/7</span></>}
          text="Call, WhatsApp or visit us. Help is one tap away."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal className="rounded-3xl bg-navy-900 p-8 text-white shadow-lift sm:p-10">
            <LiveBadge light />
            <div className="mt-6 flex items-center gap-4">
              <img src={asset('images/logo-badge.png')} alt="" className="h-20 w-auto drop-shadow-lg" />
              <h3 className="m-0">
                <img src={asset('images/logo-wordmark.png')} alt="LIFE LONG" className="h-7 w-auto sm:h-9" />
              </h3>
            </div>
            <p className="mt-3 text-sm font-bold tracking-[0.2em] text-white/70">EMERGENCY MEDICAL SERVICE</p>

            <dl className="mt-8 space-y-6">
              <div className="flex gap-4">
                <dt className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <MapPin className="h-5 w-5 text-red-400" />
                  <span className="sr-only">Address</span>
                </dt>
                <dd>
                  <p className="text-xs font-bold uppercase tracking-wider text-white/50">Address</p>
                  <p className="mt-1 font-semibold">{BUSINESS.address}</p>
                </dd>
              </div>
              <div className="flex gap-4">
                <dt className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <Phone className="h-5 w-5 text-red-400" />
                  <span className="sr-only">Phone</span>
                </dt>
                <dd className="flex-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-white/50">Phone</p>
                  <ul className="mt-2 space-y-2">
                    {PHONES.map((p) => (
                      <li key={p.raw} className="flex flex-wrap items-center justify-between gap-2">
                        <a href={telLink(p.raw)} className="text-lg font-bold hover:text-red-300">
                          {p.display}
                        </a>
                        <a href={telLink(p.raw)} className="rounded-full bg-emergency px-4 py-1.5 text-xs font-bold uppercase hover:bg-emergency-dark">
                          Call now
                        </a>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="flex gap-4">
                <dt className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <InstagramIcon className="h-5 w-5 text-red-400" />
                  <span className="sr-only">Instagram</span>
                </dt>
                <dd>
                  <p className="text-xs font-bold uppercase tracking-wider text-white/50">Instagram</p>
                  <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer" className="mt-1 block font-semibold hover:text-red-300">
                    {BUSINESS.instagramHandle}
                  </a>
                </dd>
              </div>
              <div className="flex gap-4">
                <dt className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <Clock className="h-5 w-5 text-red-400" />
                  <span className="sr-only">Availability</span>
                </dt>
                <dd>
                  <p className="text-xs font-bold uppercase tracking-wider text-white/50">Availability</p>
                  <p className="mt-1 font-semibold">24/7 Emergency Services</p>
                </dd>
              </div>
            </dl>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-wa">
                <WhatsAppIcon /> WhatsApp Enquiry
              </a>
              <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <Navigation className="h-4 w-4" /> Get Directions
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
            <iframe
              title="Map: MCH, Parippally, Kollam"
              src={mapsEmbedUrl}
              className="h-[360px] w-full flex-1 border-0 lg:h-full lg:min-h-[480px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-navy-900">
                <MapPin className="h-4 w-4 text-emergency" /> {BUSINESS.addressShort}
              </p>
              <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-emergency hover:underline">
                Open in Google Maps →
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
