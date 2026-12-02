import { useEffect, useRef, useState } from 'react'

function Navbar({ activePage, onNavigate, theme = 'light', onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false)
      }
    }

    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  const handleSelectPage = (event, page) => {
    event.preventDefault()
    onNavigate(page)
    setMenuOpen(false)
    setDropdownOpen(false)
  }

  const isGuideActive = activePage === 'akwarium' || activePage === 'kalkulator'

  return (
    <header>
      <nav className="navbar navbar-expand-lg sticky-top">
        <div className="container">
          <a
            className="navbar-brand fw-bold"
            href="#start"
            onClick={(e) => handleSelectPage(e, 'start')}
          >
            Aqua <span>Zakątek</span>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            aria-controls="mainNav"
            aria-expanded={menuOpen}
            aria-label="Przełącz menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className={`collapse navbar-collapse${menuOpen ? ' show' : ''}`}
            id="mainNav"
          >
            <ul className="navbar-nav ms-auto">
              <li>
                <a
                  className={`nav-link${activePage === 'start' ? ' active' : ''}`}
                  href="#start"
                  onClick={(e) => handleSelectPage(e, 'start')}
                >
                  Start
                </a>
              </li>
              <li>
                <a
                  className={`nav-link${activePage === 'ryby' ? ' active' : ''}`}
                  href="#ryby"
                  onClick={(e) => handleSelectPage(e, 'ryby')}
                >
                  Ryby
                </a>
              </li>
              <li>
                <a
                  className={`nav-link${activePage === 'rosliny' ? ' active' : ''}`}
                  href="#rosliny"
                  onClick={(e) => handleSelectPage(e, 'rosliny')}
                >
                  Rośliny
                </a>
              </li>
              <li
                className={`dropdown${dropdownOpen ? ' show' : ''}`}
                ref={dropdownRef}
              >
                <a
                  className={`nav-link dropdown-toggle${isGuideActive ? ' active' : ''}`}
                  href="#poradnik"
                  role="button"
                  aria-expanded={dropdownOpen}
                  onClick={(e) => {
                    e.preventDefault()
                    setDropdownOpen((prev) => !prev)
                  }}
                >
                  Poradnik
                </a>
                <ul className={`dropdown-menu${dropdownOpen ? ' show' : ''}`}>
                  <li>
                    <a
                      className="dropdown-item"
                      href="#akwarium"
                      onClick={(e) => handleSelectPage(e, 'akwarium')}
                    >
                      Zakładanie akwarium
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="#kalkulator"
                      onClick={(e) => handleSelectPage(e, 'kalkulator')}
                    >
                      Kalkulator
                    </a>
                  </li>
                </ul>
              </li>
              <li>
                <a
                  className={`nav-link${activePage === 'kontakt' ? ' active' : ''}`}
                  href="#kontakt"
                  onClick={(e) => handleSelectPage(e, 'kontakt')}
                >
                  Kontakt
                </a>
              </li>
              <li className="theme-toggle-item d-flex align-items-center">
                <button
                  type="button"
                  className="btn btn-sm theme-toggle-btn"
                  aria-label="Zmień motyw kolorystyczny"
                  onClick={onToggleTheme}
                >
                  {theme === 'dark' ? '☀ Jasny' : '☾ Ciemny'}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
