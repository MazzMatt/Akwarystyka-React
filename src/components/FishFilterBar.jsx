const DIFFICULTY_OPTIONS = [
  { value: 'wszystkie', label: 'Wszystkie' },
  { value: 'łatwy', label: 'Łatwy' },
  { value: 'średni', label: 'Średni' },
]

function FishFilterBar({
  searchQuery,
  onSearchChange,
  difficulty,
  onDifficultyChange,
  resultsCount,
}) {
  return (
    <div className="info-card bg-white p-3 mb-4">
      <div className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div style={{ flex: '1 1 240px' }}>
          <label className="form-label" htmlFor="fishSearch">
            Wyszukaj gatunek
          </label>
          <input
            id="fishSearch"
            type="search"
            className="form-control"
            placeholder="np. neon, gupik, kirys..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div>
          <span className="form-label">Poziom trudności</span>
          <div className="btn-group" role="group" aria-label="Filtr trudności">
            {DIFFICULTY_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`btn btn-outline-primary${difficulty === option.value ? ' active' : ''}`}
                onClick={() => onDifficultyChange(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="small text-muted">
          Znaleziono gatunków w tabeli: <strong>{resultsCount}</strong>
        </div>
      </div>
    </div>
  )
}

export default FishFilterBar
