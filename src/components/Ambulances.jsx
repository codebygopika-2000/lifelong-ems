import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'
import { PRIMARY_PHONE, serviceWaMessage, telLink, waLink } from '../data/site'
import { Icon, Reveal, SectionHeading, WhatsAppIcon, asset } from './ui'

const FLEET_PHOTOS = [
  {
    src: 'images/lifelong-ambulances-1.jpg',
    alt: 'Two LIFE LONG van ambulances with roof light bars',
    caption: 'LIFE LONG van ambulances',
  },
  {
    src: 'images/lifelong-ambulances-2.jpg',
    alt: 'LIFE LONG ambulances including a vehicle marked Mobile ICU',
    caption: 'LIFE LONG ambulances, incl. Mobile ICU',
  },
]

const TYPES = [
  { title: 'ICU Ambulance', icon: 'HeartPulse', note: 'Critical-care transfers' },
  { title: 'NICU Ambulance', icon: 'Baby', note: 'For newborns' },
  { title: 'PICU Ambulance', icon: 'Smile', note: 'For children' },
  { title: 'Basic / Normal Ambulance', icon: 'Ambulance', note: 'Everyday patient transport' },
  { title: 'AC Ambulance', icon: 'Snowflake', note: 'Comfortable long trips' },
  { title: 'Non-AC Ambulance', icon: 'Wind', note: 'Local transport' },
]

export default function Ambulances() {
  return (
    <section id="ambulances" className="section bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Ambulances"
          title={<>Meet the <span className="text-emergency">LIFE LONG</span> fleet</>}
          text="Real photographs of our ambulances, and the ambulance types you can request."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {FLEET_PHOTOS.map((p, i) => (
            <Reveal key={p.src} delay={i * 0.1}>
              <figure className="group relative overflow-hidden rounded-3xl bg-navy-950 shadow-lift">
                <img
                  src={asset(p.src)}
                  alt={p.alt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent" />
                <figcaption className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-3 p-6">
                  <span>
                    <span className="mb-2 inline-block rounded-full bg-emergency px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      Our vehicles
                    </span>
                    <span className="block font-display text-lg font-extrabold text-white sm:text-xl">{p.caption}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TYPES.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:border-emergency/40 hover:shadow-card"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emergency-soft text-emergency transition-colors group-hover:bg-emergency group-hover:text-white">
                <Icon name={t.icon} className="h-6 w-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-bold text-navy-900">{t.title}</span>
                <span className="block text-sm text-slate-500">{t.note}</span>
              </span>
              <a
                href={waLink(serviceWaMessage(t.title))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-whatsapp/10 text-whatsapp-dark transition hover:bg-whatsapp hover:text-white"
                aria-label={`Enquire about ${t.title} on WhatsApp`}
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </motion.div>
          ))}
        </div>

        <Reveal className="mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl bg-navy-900 p-8 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="text-2xl font-extrabold text-white">Not sure which ambulance you need?</h3>
            <p className="mt-2 text-white/70">Call us and describe the patient’s condition. We’ll help you choose.</p>
          </div>
          <a href={telLink(PRIMARY_PHONE.raw)} className="btn-red shrink-0">
            <Phone className="h-4 w-4" /> Call {PRIMARY_PHONE.display}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
