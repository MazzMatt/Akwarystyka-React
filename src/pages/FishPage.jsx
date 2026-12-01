import { useState } from 'react'
import FishCard from '../components/FishCard.jsx'
import FishFilterBar from '../components/FishFilterBar.jsx'
import FishTable from '../components/FishTable.jsx'
import { FISH_CARDS, FISH_REQUIREMENTS } from '../data/fishData.js'

function FishPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [difficulty, setDifficulty] = useState('wszystkie')

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredCards = FISH_CARDS.filter((fish) => {
    const matchesDifficulty =
      difficulty === 'wszystkie' || fish.difficulty === difficulty
    const matchesQuery =
      !normalizedQuery ||
      fish.name.toLowerCase().includes(normalizedQuery) ||
      fish.description.toLowerCase().includes(normalizedQuery) ||
      fish.badge.toLowerCase().includes(normalizedQuery)

    return matchesDifficulty && matchesQuery
  })

  const filteredRows = FISH_REQUIREMENTS.filter((row) => {
    const matchesDifficulty =
      difficulty === 'wszystkie' || row.difficulty === difficulty
    const matchesQuery =
      !normalizedQuery || row.species.toLowerCase().includes(normalizedQuery)

    return matchesDifficulty && matchesQuery
  })

  const resetFilters = () => {
    setSearchQuery('')
    setDifficulty('wszystkie')
  }

  return (
    <main className="section-band">
      <div className="container">
        <h1 className="section-title">Ryby do spokojnego akwarium</h1>
        <div className="accent-line mb-4"></div>

        <FishFilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          difficulty={difficulty}
          onDifficultyChange={setDifficulty}
          resultsCount={filteredRows.length}
        />

        {filteredCards.length > 0 ? (
          <div className="row g-4">
            {filteredCards.map((fish) => (
              <FishCard key={fish.id} fish={fish} />
            ))}
          </div>
        ) : (
          <div className="result-box p-4 d-flex flex-wrap align-items-center justify-content-between gap-2">
            <span>Brak kart gatunków pasujących do podanych filtrów.</span>
            <button
              type="button"
              className="btn btn-outline-primary btn-sm"
              onClick={resetFilters}
            >
              Wyczyść filtry
            </button>
          </div>
        )}

        <FishTable rows={filteredRows} />
      </div>
    </main>
  )
}

export default FishPage
