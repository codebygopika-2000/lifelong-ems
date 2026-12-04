import { motion } from 'framer-motion'
import { CheckCircle2, MapPin, Phone } from 'lucide-react'
import { PRIMARY_PHONE, telLink } from '../data/site'
import { ParallaxImg, Reveal, asset } from './ui'

const POINTS = [
  'ICU, NICU & PICU ambulances',
  'Basic & normal ambulance service',
  'AC & Non-AC options',
  'Interstate emergency transport',
  'Mobile mortuary service',
  'Oxygen available',
]

export default function About() {
  return (
    <section id="about" className="section overflow-hidden bg-white">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="relative order-2 lg:order-1">
          <div className="absolute -left-6 -top-6 h-40 w-40 rounded-3xl bg-emergency-soft" />
          <div className="absolute -bottom-6 -right-6 h-40 w-40 rounded-3xl bg-navy-900/5" />
          <div className="group relative overflow-hidden rounded-3xl shadow-lift">
            <ParallaxImg
              src="images/fleet/mobile-icu.webp"
              alt="LIFE LONG Mobile ICU ambulance"
              className="aspect-[4/5] w-full sm:aspect-[5/5]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center gap-2 text-sm font-semibold text-white">
              <MapPin className="h-4 w-4 text-red-400" /> Based at MCH, Parippally, Kollam
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: -6 }}
            whileInView={{ opacity: 1, y: 0, rotate: -4 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -bottom-10 -left-4 hidden w-40 overflow-hidden rounded-2xl border-4 border-white shadow-lift sm:block lg:w-48"
          >
            <img src={asset('images/fleet/fleet-daylight.webp')} alt="LIFE LONG ambulance fleet" loading="lazy" className="aspect-[3/4] w-full object-cover" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, type: 'spring' }}
            className="absolute -right-2 -top-6 rounded-2xl bg-emergency px-5 py-4 text-center text-white shadow-glow sm:-right-6"
          >
            <div className="font-display text-3xl font-black">24/7</div>
            <div className="text-[11px] font-bold uppercase tracking-wider">Always ready</div>
          </motion.div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-emergency-soft px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-emergency">
              <span className="h-1.5 w-1.5 rounded-full bg-current" /> About Us
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Dependable care, <span className="text-emergency">every mile</span> of the way.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              LIFE LONG Emergency Medical Service is committed to providing dependable ambulance transportation and
              emergency medical support. Based in MCH, Parippally, Kollam, we offer different ambulance
              transportation options, including ICU, NICU, PICU, basic and normal ambulance services, along with
              interstate emergency transportation.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Our commitment is to make emergency transportation accessible whenever people need assistance.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {POINTS.map((p) => (
                <li key={p} className="flex items-center gap-3 font-semibold text-navy-900">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emergency" /> {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.3} className="mt-10 flex flex-wrap items-center gap-4">
            <a href={telLink(PRIMARY_PHONE.raw)} className="btn-red">
              <Phone className="h-4 w-4" /> Call {PRIMARY_PHONE.display}
            </a>
            <p className="font-display text-sm font-extrabold italic tracking-wide text-navy-700">
              “OUR PROMISES NEVER ENDS...”
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
