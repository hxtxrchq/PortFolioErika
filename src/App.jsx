import Header from './components/Header'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Voice from './sections/Voice'
import Experience from './sections/Experience'
import Method from './sections/Method'
import Portfolio from './sections/Portfolio'
import Testimonials from './sections/Testimonials'
import FinalCTA from './sections/FinalCTA'
import Footer from './sections/Footer'

function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Header />

      <main className="layout gap-y-4 py-3 md:gap-y-6 md:py-4">
        <Hero />
        <About />
        <Services />
        <Voice />
        <Experience />
        <Method />
        <Portfolio />
        <Testimonials />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  )
}

export default App
