import { useState } from 'react'

function LocationPanel() {
  const [coords, setCoords] = useState(null)
  const [statusMessage, setStatusMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleLocate = () => {
    if (!navigator.geolocation) {
      setStatusMessage('Ta przeglądarka nie obsługuje geolokalizacji.')
      setCoords(null)
      return
    }

    setIsLoading(true)
    setStatusMessage('Pobieranie lokalizacji...')

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude.toFixed(5)
        const lng = position.coords.longitude.toFixed(5)
        setCoords({ lat, lng })
        setStatusMessage(`Twoja pozycja: ${lat}, ${lng}.`)
        setIsLoading(false)
      },
      () => {
        setCoords(null)
        setStatusMessage('Nie udostępniono lokalizacji.')
        setIsLoading(false)
      }
    )
  }

  return (
    <aside className="col-12">
      <div className="info-card bg-white p-4 location-panel">
        <div className="location-copy">
          <h2 className="h4">Lokalizacja sklepu lub serwisu</h2>
          <p>
            Po kliknięciu możesz wyświetlić swoją pozycję na mapie Google i
            wygodniej zaplanować najbliższy zakup sprzętu albo roślin.
          </p>
          <button
            className="btn btn-success"
            type="button"
            disabled={isLoading}
            onClick={handleLocate}
          >
            {isLoading ? 'Pobieranie...' : 'Pobierz lokalizację'}
          </button>
          {statusMessage && (
            <div id="wynikGeo" className="mt-3 small">
              {statusMessage}
            </div>
          )}
        </div>

        {coords && (
          <div id="ramkaMapy" className="map-frame">
            <iframe
              title="Mapa Google z aktualną lokalizacją"
              loading="lazy"
              allowFullScreen
              src={`https://maps.google.com/maps?q=${coords.lat},${coords.lng}&z=14&output=embed`}
            ></iframe>
          </div>
        )}
      </div>
    </aside>
  )
}

export default LocationPanel
