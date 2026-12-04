import { motion } from 'framer-motion'
import { WHY_US } from '../data/site'
import { Icon, SectionHeading } from './ui'

export default function WhyUs() {
  return (
    <section id="why-us" className="section relative overflow-hidden bg-navy-950">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-emergency/15 blur-[140px]" />
      <div className="container-x relative">
        <SectionHeading
          light
          eyebrow="Why Choose Us"
          title={<>Why families trust <span className="text-red-400">LIFE LONG</span></>}
          text="Simple, honest reasons, with no exaggerated claims."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((w, i) => (
            <motion.div
              key={w.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-colors hover:border-emergency/50 hover:bg-white/[0.07]"
            >
              <motion.span
                className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emergency to-emergency-dark text-white shadow-glow"
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
              >
                <Icon name={w.icon} className="h-7 w-7" />
              </motion.span>
              <h3 className="mt-5 text-lg font-extrabold text-white">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{w.text}</p>
              <span className="absolute bottom-0 left-0 h-1 w-0 bg-emergency transition-all duration-500 group-hover:w-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
