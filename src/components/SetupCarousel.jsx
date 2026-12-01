import { useEffect, useState } from 'react'

function SetupCarousel({ slides, intervalMs = 5000 }) {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length)
    }, intervalMs)

    return () => clearInterval(timer)
  }, [slides.length, intervalMs])

  const showPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const showNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length)
  }

  return (
    <>
      <div id="karuzelaZakladania" className="carousel setup-carousel mb-5">
        <div className="carousel-inner rounded">
          {slides.map((slide, index) => (
            <div
              key={slide.title}
              className={`carousel-item${index === activeIndex ? ' active' : ''}`}
            >
              <img
                src={`${import.meta.env.BASE_URL}${slide.image}`}
                className="d-block w-100"
                alt={slide.alt}
              />
            </div>
          ))}
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          onClick={showPrev}
          aria-label="Poprzedni slajd"
        >
          <span className="carousel-control-prev-icon"></span>
          <span className="visually-hidden">Poprzedni</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          onClick={showNext}
          aria-label="Następny slajd"
        >
          <span className="carousel-control-next-icon"></span>
          <span className="visually-hidden">Następny</span>
        </button>
      </div>

      <div className="setup-notes mb-5" aria-label="Opis aktualnego zdjęcia">
        <div className="setup-progress">
          {slides.map((slide, index) => (
            <span
              key={slide.title}
              className={index === activeIndex ? 'active' : ''}
              style={{ cursor: 'pointer' }}
              onClick={() => setActiveIndex(index)}
              title={`Przejdź do kroku ${index + 1}`}
            ></span>
          ))}
        </div>

        {slides.map((slide, index) => (
          <article
            key={slide.title}
            className={`setup-note${index === activeIndex ? ' active' : ''}`}
          >
            <span className="setup-label">
              Zdjęcie {index + 1} z {slides.length}
            </span>
            <h2 className="h5">{slide.title}</h2>
            <p>{slide.description}</p>
          </article>
        ))}
      </div>
    </>
  )
}

export default SetupCarousel
