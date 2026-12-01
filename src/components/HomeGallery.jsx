import { useEffect, useState } from 'react'

function HomeGallery({ slides, intervalMs = 3500 }) {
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
    <div id="homeGallery" className="carousel photo-gallery">
      <div className="carousel-inner">
        {slides.map((slide, index) => (
          <div
            key={slide.title}
            className={`carousel-item${index === activeIndex ? ' active' : ''}`}
          >
            <img
              src={`${import.meta.env.BASE_URL}${slide.image}`}
              className="d-block w-100"
              alt={slide.title}
            />
            <div className="carousel-caption">
              <h3 className="h6 mb-1">{slide.title}</h3>
              <p className="mb-0 small">{slide.latin}</p>
            </div>
          </div>
        ))}
      </div>
      <button
        className="carousel-control-prev"
        type="button"
        onClick={showPrev}
        aria-label="Poprzednie zdjęcie"
      >
        <span className="carousel-control-prev-icon"></span>
        <span className="visually-hidden">Poprzedni</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        onClick={showNext}
        aria-label="Następne zdjęcie"
      >
        <span className="carousel-control-next-icon"></span>
        <span className="visually-hidden">Następny</span>
      </button>
    </div>
  )
}

export default HomeGallery
