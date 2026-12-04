import { MotionConfig } from 'framer-motion'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Ambulances from './components/Ambulances'
import WhyUs from './components/WhyUs'
import Gallery from './components/Gallery'
import Instagram from './components/Instagram'
import Enquiry from './components/Enquiry'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingContact from './components/FloatingContact'
import Ticker from './components/Ticker'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Ticker />
        <About />
        <Services />
        <Ambulances />
        <WhyUs />
        <Gallery />
        <Ticker tone="navy" />
        <Instagram />
        <Enquiry />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
    </MotionConfig>
  )
}
