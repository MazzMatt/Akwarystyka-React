import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import HomePage from './pages/HomePage.jsx'
import FishPage from './pages/FishPage.jsx'
import PlantsPage from './pages/PlantsPage.jsx'
import AquariumPage from './pages/AquariumPage.jsx'
import CalculatorPage from './pages/CalculatorPage.jsx'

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
      case 'start':
        return <HomePage onNavigate={setActivePage} />
      case 'ryby':
        return <FishPage />
      case 'rosliny':
        return <PlantsPage />
      case 'akwarium':
        return <AquariumPage />
      case 'kalkulator':
        return <CalculatorPage />
      default:
        return (
          <main className="section-band">
            <div className="container">
              <h1 className="section-title">{PAGE_TITLES[activePage]}</h1>
              <div className="accent-line mb-3"></div>
              <p>Sekcja w trakcie migracji do komponentów React.</p>
            </div>
          </main>
        )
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
