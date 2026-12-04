import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { SectionHeading, asset } from './ui'

// Genuine LIFE LONG photographs (public/images/fleet). Add new ones here.
const PHOTOS = [
  { src: 'icu-ambulance-hero', alt: 'LIFE LONG ICU-level ambulance', tags: ['icu'] },
  { src: 'fleet-daylight', alt: 'Three LIFE LONG ambulances lined up', tags: ['fleet'] },
  { src: 'mobile-icu', alt: 'LIFE LONG Mobile ICU ambulance', tags: ['icu'] },
  { src: 'fleet-night', alt: 'LIFE LONG ambulance fleet at night', tags: ['fleet', 'night'] },
  { src: 'eeco-ambulance', alt: 'LIFE LONG ambulance with roof light bar', tags: ['basic'] },
  { src: 'icu-ambulance-front', alt: 'Front view of a LIFE LONG ICU ambulance', tags: ['icu'] },
  { src: 'basic-life-support', alt: 'LIFE LONG Basic Life Support ambulance at night', tags: ['basic', 'night'] },
  { src: 'traveller-ambulance', alt: 'LIFE LONG Force Traveller ambulance', tags: ['fleet'] },
  { src: 'eeco-ambulance-lights', alt: 'LIFE LONG ambulance with emergency lights on', tags: ['basic'] },
  { src: 'fleet-night-close', alt: 'LIFE LONG ambulances ready at night', tags: ['fleet', 'night'] },
  { src: 'on-the-road', alt: 'LIFE LONG ambulance on the road', tags: ['basic'] },
  { src: 'night-response', alt: 'LIFE LONG ambulance on night duty', tags: ['basic', 'night'] },
]

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'icu', label: 'ICU Ambulances' },
  { key: 'basic', label: 'Basic Ambulances' },
  { key: 'fleet', label: 'Our Fleet' },
  { key: 'night', label: 'Night Service' },
]

const url = (p) => asset(`images/fleet/${p.src}.webp`)

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [index, setIndex] = useState(null)
  const list = useMemo(() => (filter === 'all' ? PHOTOS : PHOTOS.filter((p) => p.tags.includes(filter))), [filter])

  const close = useCallback(() => setIndex(null), [])
  const step = useCallback((d) => setIndex((i) => (i + d + list.length) % list.length), [list.length])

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
          text="Real photographs of LIFE LONG ambulances, day and night. Tap any photo to view it larger."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter photos">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={filter === f.key}
              onClick={() => setFilter(f.key)}
              className={`relative rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                filter === f.key ? 'text-white' : 'bg-white text-navy-900 shadow-sm hover:text-emergency'
              }`}
            >
              {filter === f.key && (
                <motion.span layoutId="gallery-pill" className="absolute inset-0 rounded-full bg-emergency shadow-glow" />
              )}
              <span className="relative">{f.label}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.button
                layout
                key={p.src}
                type="button"
                onClick={() => setIndex(i)}
                initial={{ opacity: 0, scale: 0.85, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.45, delay: i * 0.03, ease: [0.22, 1, 0.36, 1] }}
                className="group relative block overflow-hidden rounded-2xl bg-navy-950 text-left shadow-card sm:rounded-3xl"
                aria-label={`View photo: ${p.alt}`}
              >
                <img
                  src={url(p)}
                  alt={p.alt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute bottom-3 left-3 right-3 translate-y-4 text-xs font-semibold text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:text-sm">
                  {p.alt}
                </span>
                <span className="absolute right-3 top-3 flex h-9 w-9 scale-75 items-center justify-center rounded-full bg-white text-navy-900 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {index !== null && list[index] && (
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
              className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); step(-1) }}
              className="absolute left-2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"
              aria-label="Previous photo"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <motion.figure
              key={list[index].src}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="max-h-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={url(list[index])} alt={list[index].alt} className="max-h-[82vh] w-auto rounded-2xl object-contain" />
              <figcaption className="mt-4 text-center text-sm text-white/80">
                {list[index].alt} · {index + 1} / {list.length}
              </figcaption>
            </motion.figure>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); step(1) }}
              className="absolute right-2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"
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
