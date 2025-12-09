import './App.css'
import { Navigation } from './components/Navigation'
import { Hero } from './components/Hero'
import { Features } from './components/Features'
import { HowItWorks } from './components/HowItWorks'
import { UseCases } from './components/UseCases'
import { DownloadSection } from './components/DownloadSection'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-black text-gray-100">
      <Navigation />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <UseCases />
        <DownloadSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
