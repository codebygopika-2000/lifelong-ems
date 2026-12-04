import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'
import { PRIMARY_PHONE, telLink, waLink } from '../data/site'
import { WhatsAppIcon } from './ui'

/** Floating call + WhatsApp buttons (tablet/desktop) and a bottom contact bar (mobile). */
export default function FloatingContact() {
  return (
    <>
      <div className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 md:flex">
        <motion.a
          href={telLink(PRIMARY_PHONE.raw)}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.2, type: 'spring' }}
          className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-emergency text-white shadow-glow"
          aria-label={`Emergency call ${PRIMARY_PHONE.display}`}
        >
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-emergency" />
          <Phone className="relative h-6 w-6" />
          <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-full bg-navy-900 px-3 py-1.5 text-xs font-bold text-white opacity-0 transition group-hover:opacity-100">
            Emergency call
          </span>
        </motion.a>
        <motion.a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.4, type: 'spring' }}
          className="group relative flex h-16 w-16 animate-floaty items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_12px_30px_-6px_rgba(37,211,102,0.7)]"
          aria-label="Chat on WhatsApp"
        >
          <WhatsAppIcon className="h-8 w-8" />
          <span className="pointer-events-none absolute right-20 whitespace-nowrap rounded-full bg-navy-900 px-3 py-1.5 text-xs font-bold text-white opacity-0 transition group-hover:opacity-100">
            WhatsApp enquiry
          </span>
        </motion.a>
      </div>

      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.8, type: 'spring', damping: 22 }}
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-slate-200 bg-white/95 p-2.5 shadow-[0_-8px_24px_-12px_rgba(10,23,51,0.25)] backdrop-blur md:hidden"
        style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
      >
        <a href={telLink(PRIMARY_PHONE.raw)} className="flex items-center justify-center gap-2 rounded-xl bg-emergency py-3.5 text-sm font-bold uppercase text-white">
          <Phone className="h-5 w-5" /> Call Now
        </a>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-whatsapp py-3.5 text-sm font-bold uppercase text-white">
          <WhatsAppIcon /> WhatsApp
        </a>
      </motion.div>
    </>
  )
}
