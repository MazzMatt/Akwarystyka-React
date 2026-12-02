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

function loadInitialTheme() {
  try {
    return localStorage.getItem('aquaTheme') === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

function App() {
  const [activePage, setActivePage] = useState('start')
  const [theme, setTheme] = useState(loadInitialTheme)

  useEffect(() => {
    document.title = PAGE_TITLES[activePage] || 'Aqua Zielony Zakątek'
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [activePage])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('aquaTheme', theme)
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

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
      <Navbar
        activePage={activePage}
        onNavigate={setActivePage}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      {renderPage()}
      <Footer />
    </>
  )
}

export default App
