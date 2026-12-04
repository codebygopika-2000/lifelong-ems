import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ImagePlus, Maximize2, X } from 'lucide-react'
import { SectionHeading, asset } from './ui'

// Only genuine LIFE LONG images. Add new photos to public/images/ and list them here.
const PHOTOS = [
  { src: 'images/lifelong-ambulances-1.jpg', alt: 'LIFE LONG van ambulances', tag: 'Ambulance exterior', wide: true },
  { src: 'images/lifelong-ambulances-2.jpg', alt: 'LIFE LONG ambulances including Mobile ICU', tag: 'ICU & AC ambulances' },
  { src: 'images/business-card-back.jpg', alt: 'LIFE LONG business card showing the ambulance fleet', tag: 'Our fleet' },
  { src: 'images/business-card-front.jpg', alt: 'LIFE LONG business card listing services', tag: 'Our services', wide: true },
]

// Clearly marked slots waiting for original photographs from LIFE LONG.
const PLACEHOLDERS = ['ICU ambulance interior', 'NICU / PICU setup', 'Normal ambulance', 'Our medical team']

export default function Gallery() {
  const [index, setIndex] = useState(null)
  const close = useCallback(() => setIndex(null), [])
  const step = useCallback((d) => setIndex((i) => (i + d + PHOTOS.length) % PHOTOS.length), [])

  useEffect(() => {
    if (index === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index, close, step])

  return (
    <section id="gallery" className="section bg-slate-50">
      <div className="container-x">
        <SectionHeading
          eyebrow="Gallery"
          title={<>Our <span className="text-emergency">ambulance</span> gallery</>}
          text="Genuine photographs of LIFE LONG vehicles. Tap any photo to view it larger."
        />

        <div className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PHOTOS.map((p, i) => (
            <motion.button
              key={p.src}
              type="button"
              onClick={() => setIndex(i)}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className={`group relative overflow-hidden rounded-3xl bg-navy-950 text-left shadow-card ${
                p.wide ? 'lg:col-span-2' : ''
              } ${i === 0 ? 'sm:row-span-2' : ''}`}
              aria-label={`View photo: ${p.alt}`}
            >
              <img
                src={asset(p.src)}
                alt={p.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent opacity-80 transition-opacity group-hover:opacity-100" />
              <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-navy-900">
                {p.tag}
              </span>
              <span className="absolute right-4 top-4 flex h-10 w-10 scale-75 items-center justify-center rounded-full bg-white text-navy-900 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </span>
            </motion.button>
          ))}

          {PLACEHOLDERS.map((label) => (
            <div
              key={label}
              className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-300 bg-white p-6 text-center"
            >
              <ImagePlus className="h-10 w-10 text-slate-300" />
              <p className="mt-3 font-bold text-navy-900">{label}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-400">Photo coming soon</p>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-950/95 p-4 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
          >
            <button
              type="button"
              onClick={close}
              className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); step(-1) }}
              className="absolute left-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"
              aria-label="Previous photo"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <motion.figure
              key={index}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="max-h-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={asset(PHOTOS[index].src)}
                alt={PHOTOS[index].alt}
                className="max-h-[80vh] w-auto rounded-2xl object-contain"
              />
              <figcaption className="mt-4 text-center text-sm text-white/80">
                {PHOTOS[index].alt} · {index + 1} / {PHOTOS.length}
              </figcaption>
            </motion.figure>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); step(1) }}
              className="absolute right-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"
              aria-label="Next photo"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
