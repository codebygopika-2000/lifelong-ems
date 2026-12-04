import { ArrowUpRight } from 'lucide-react'
import { BUSINESS } from '../data/site'
import { InstagramIcon, Reveal } from './ui'

// No live feed is connected. This section links to the real profile instead of showing fake posts.
export default function Instagram() {
  return (
    <section className="bg-white py-16">
      <div className="container-x">
        <Reveal>
          <a
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col items-center gap-6 overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] p-8 text-white shadow-lift sm:flex-row sm:p-10"
          >
            <span className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 transition-transform duration-700 group-hover:scale-125" />
            <span className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-white/15 ring-1 ring-white/30 backdrop-blur transition-transform duration-500 group-hover:rotate-6">
              <InstagramIcon className="h-10 w-10" />
            </span>
            <span className="relative flex-1 text-center sm:text-left">
              <span className="block text-xs font-bold uppercase tracking-[0.25em] text-white/80">Follow us on Instagram</span>
              <span className="mt-1 block font-display text-2xl font-black sm:text-3xl">{BUSINESS.instagramHandle}</span>
              <span className="mt-2 block text-white/85">
                See our ambulances, updates and service photos on our official Instagram page.
              </span>
            </span>
            <span className="relative inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold uppercase tracking-wide text-[#dd2a7b] transition group-hover:gap-3">
              Follow <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
