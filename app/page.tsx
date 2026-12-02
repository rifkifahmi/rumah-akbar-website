import Header from './components/Header'
import Hero from './components/Hero'
import TrustIndicators from './components/TrustIndicators'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Facilities from './components/Facilities'
import Pricing from './components/Pricing'
import GuestReviews from './components/GuestReviews'
import BookingOptions from './components/BookingOptions'
import Location from './components/Location'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustIndicators />
        <Gallery />
        <Testimonials />
        <Facilities />
        <Pricing />
        <GuestReviews />
        <BookingOptions />
        <Location />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
