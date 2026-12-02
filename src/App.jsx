import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import HomePage from './pages/HomePage.jsx'
import FishPage from './pages/FishPage.jsx'
import PlantsPage from './pages/PlantsPage.jsx'
import AquariumPage from './pages/AquariumPage.jsx'
import CalculatorPage from './pages/CalculatorPage.jsx'
import ContactPage from './pages/ContactPage.jsx'

const PAGE_TITLES = {
  start: 'Aqua Zielony Zakątek',
  ryby: 'Ryby akwariowe | Aqua Zakątek',
  rosliny: 'Rośliny | Aqua Zakątek',
  akwarium: 'Zakładanie akwarium | Aqua Zakątek',
  kalkulator: 'Kalkulator akwarium | Aqua Zakątek',
  kontakt: 'Kontakt | Aqua Zakątek',
}

function App() {
  const [activePage, setActivePage] = useState('start')

  useEffect(() => {
    document.title = PAGE_TITLES[activePage] || 'Aqua Zielony Zakątek'
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [activePage])

  const renderPage = () => {
    switch (activePage) {
      case 'ryby':
        return <FishPage />
      case 'rosliny':
        return <PlantsPage />
      case 'akwarium':
        return <AquariumPage />
      case 'kalkulator':
        return <CalculatorPage />
      case 'kontakt':
        return <ContactPage />
      case 'start':
      default:
        return <HomePage onNavigate={setActivePage} />
    }
  }

  return (
    <>
      <Navbar activePage={activePage} onNavigate={setActivePage} />
      {renderPage()}
      <Footer />
    </>
  )
}

export default App
