import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import About from './components/About'
import Services from './components/Services'
import BilletesBanner from './components/BilletesBanner'
import Gallery from './components/Gallery'
import PriceTable from './components/PriceTable'
import Reviews from './components/Reviews'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Location from './components/Location'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <BilletesBanner />
        <Gallery />
        <PriceTable />
        <Reviews />
        <FAQ />
        <CTA />
        <Location />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default App
