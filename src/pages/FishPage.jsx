import FishCard from '../components/FishCard.jsx'
import FishTable from '../components/FishTable.jsx'
import { FISH_CARDS, FISH_REQUIREMENTS } from '../data/fishData.js'

function FishPage() {
  return (
    <main className="section-band">
      <div className="container">
        <h1 className="section-title">Ryby do spokojnego akwarium</h1>
        <div className="accent-line mb-4"></div>

        <div className="row g-4">
          {FISH_CARDS.map((fish) => (
            <FishCard key={fish.id} fish={fish} />
          ))}
        </div>

        <FishTable rows={FISH_REQUIREMENTS} />
      </div>
    </main>
  )
}

export default FishPage
