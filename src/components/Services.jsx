import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { SERVICES, serviceWaMessage, waLink } from '../data/site'
import { Icon, SectionHeading, WhatsAppIcon } from './ui'

export default function Services() {
  return (
    <section id="services" className="section relative bg-slate-50">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{ backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '24px 24px' }}
      />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Our Services"
          title={<>Ambulance services for <span className="text-emergency">every need</span></>}
          text="From critical-care transfers to everyday patient transport. Tap “Enquire Now” on any service to message us on WhatsApp."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <motion.article
              key={s.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className={`group relative flex flex-col overflow-hidden rounded-3xl border p-7 shadow-card transition-shadow duration-300 hover:shadow-lift ${
                s.highlight
                  ? 'border-emergency/30 bg-gradient-to-br from-emergency to-emergency-dark text-white'
                  : 'border-slate-200/80 bg-white'
              }`}
            >
              <div
                className={`absolute -right-10 -top-10 h-32 w-32 rounded-full transition-transform duration-500 group-hover:scale-150 ${
                  s.highlight ? 'bg-white/10' : 'bg-emergency-soft'
                }`}
              />
              <div
                className={`relative flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 group-hover:rotate-[-6deg] group-hover:scale-110 ${
                  s.highlight ? 'bg-white text-emergency' : 'bg-navy-900 text-white group-hover:bg-emergency'
                }`}
              >
                <Icon name={s.icon} className="h-7 w-7" />
              </div>
              <h3 className={`relative mt-6 text-xl font-extrabold ${s.highlight ? 'text-white' : ''}`}>{s.title}</h3>
              <p className={`relative mt-3 flex-1 leading-relaxed ${s.highlight ? 'text-white/85' : 'text-slate-600'}`}>
                {s.text}
              </p>
              <a
                href={waLink(serviceWaMessage(s.title))}
                target="_blank"
                rel="noopener noreferrer"
                className={`relative mt-6 inline-flex items-center gap-2 self-start rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
                  s.highlight
                    ? 'bg-white text-emergency hover:bg-navy-950 hover:text-white'
                    : 'bg-whatsapp/10 text-whatsapp-dark hover:bg-whatsapp hover:text-white'
                }`}
                aria-label={`Enquire about ${s.title} on WhatsApp`}
              >
                <WhatsAppIcon className="h-4 w-4" /> Enquire Now
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
