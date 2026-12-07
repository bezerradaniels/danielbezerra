import { ClientsSection } from './components/ClientsSection'
import { ContactSection } from './components/ContactSection'
import { DifferentialsSection } from './components/DifferentialsSection'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { PortfolioSection } from './components/PortfolioSection'
import { ServicesSection } from './components/ServicesSection'

function App() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header />
      <main>
        <Hero />
        <ClientsSection />
        <ServicesSection />
        <PortfolioSection />
        <DifferentialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
