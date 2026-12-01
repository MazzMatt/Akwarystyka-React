import { useState } from 'react'

function PlantCard({ plant }) {
  const [showTip, setShowTip] = useState(false)

  const toggleTip = () => {
    setShowTip((prev) => !prev)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      toggleTip()
    }
  }

  return (
    <article className="col-md-4">
      <div
        className={`card plant-card h-100${showTip ? ' zielony' : ''}`}
        role="button"
        tabIndex={0}
        aria-expanded={showTip}
        style={{ cursor: 'pointer' }}
        onClick={toggleTip}
        onKeyDown={handleKeyDown}
      >
        <img
          src={`${import.meta.env.BASE_URL}${plant.image}`}
          className="card-img-top"
          alt={plant.name}
        />
        <div className="card-body">
          <h2 className="h5">{plant.name}</h2>
          <p>{plant.description}</p>
          {showTip && (
            <p className="tip-extra small text-muted mb-0">
              <strong>Wskazówka:</strong> {plant.tip}
            </p>
          )}
        </div>
      </div>
    </article>
  )
}

export default PlantCard
