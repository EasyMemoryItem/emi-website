import Header from './components/Header'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import Features from './components/Features'
import TrainingFormula from './components/TrainingFormula'
import AircraftCoverage from './components/AircraftCoverage'
import Testimonials from './components/Testimonials'
import Business from './components/Business'
import Pricing from './components/Pricing'
import Newsletter from './components/Newsletter'
import DownloadCTA from './components/DownloadCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Features />
        <TrainingFormula />
        <AircraftCoverage />
        <Testimonials />
        <Business />
        <Pricing />
        <Newsletter />
        <DownloadCTA />
      </main>
      <Footer />
    </div>
  )
}
