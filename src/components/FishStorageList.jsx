import { useEffect, useState } from 'react'

const STORAGE_KEY = 'listaRyb'

function loadSavedFish() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function FishStorageList() {
  const [gatunek, setGatunek] = useState('')
  const [liczba, setLiczba] = useState('6')
  const [notatka, setNotatka] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [savedFish, setSavedFish] = useState(loadSavedFish)
  const [openNotes, setOpenNotes] = useState({})

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedFish))
  }, [savedFish])

  const handleSave = (event) => {
    event.preventDefault()

    const trimmedSpecies = gatunek.trim()
    const count = Number(liczba)

    if (!trimmedSpecies || count < 1) {
      setErrorMessage('Wpisz gatunek i liczbę sztuk.')
      return
    }

    const newItem = {
      id: Date.now(),
      gatunek: trimmedSpecies,
      liczba: count,
      notatka: notatka.trim(),
    }

    setSavedFish((prev) => [...prev, newItem])
    setGatunek('')
    setLiczba('6')
    setNotatka('')
    setErrorMessage('')
  }

  const toggleNote = (key) => {
    setOpenNotes((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const handleDelete = (indexToRemove) => {
    setSavedFish((prev) => prev.filter((_, idx) => idx !== indexToRemove))
  }

  return (
    <div className="info-card bg-white p-4">
      <h2 className="h5">Moja lista ryb</h2>

      <form onSubmit={handleSave} noValidate>
        <label className="form-label" htmlFor="gatunek">
          Gatunek
        </label>
        <input
          className="form-control mb-2"
          id="gatunek"
          type="text"
          placeholder="np. neon innesa"
          value={gatunek}
          onChange={(e) => setGatunek(e.target.value)}
        />

        <label className="form-label" htmlFor="liczba">
          Liczba
        </label>
        <input
          className="form-control mb-2"
          id="liczba"
          type="number"
          min="1"
          value={liczba}
          onChange={(e) => setLiczba(e.target.value)}
        />

        <label className="form-label" htmlFor="notatka">
          Notatka
        </label>
        <input
          className="form-control mb-3"
          id="notatka"
          type="text"
          placeholder="np. wpuścić po dojrzewaniu"
          value={notatka}
          onChange={(e) => setNotatka(e.target.value)}
        />

        <button className="btn btn-success" type="submit">
          Zapisz rybę
        </button>
      </form>

      {errorMessage && <div className="error mt-2">{errorMessage}</div>}

      <div id="wynikMagazynu" className="mt-3">
        {savedFish.length === 0 ? (
          <span>Brak zapisanych ryb w lokalnym magazynie danych.</span>
        ) : (
          savedFish.map((pozycja, indeks) => {
            const itemKey = pozycja.id ?? indeks
            const isNoteOpen = Boolean(openNotes[itemKey])

            return (
              <div key={itemKey} className="border-bottom py-2">
                <div className="d-flex justify-content-between align-items-center gap-2">
                  <span>
                    {pozycja.gatunek} - {pozycja.liczba} szt.
                  </span>
                  <div className="btn-group btn-group-sm">
                    <button
                      className="btn btn-outline-primary"
                      type="button"
                      onClick={() => toggleNote(itemKey)}
                    >
                      {pozycja.notatka ? 'Notatka' : 'Brak notatki'}
                    </button>
                    <button
                      className="btn btn-outline-danger"
                      type="button"
                      onClick={() => handleDelete(indeks)}
                    >
                      Usuń
                    </button>
                  </div>
                </div>

                {isNoteOpen && (
                  <div className="notatka-ryby mt-2">
                    {pozycja.notatka || 'Nie dodano notatki dla tej pozycji.'}
                  </div>
                )}
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

export default FishStorageList
