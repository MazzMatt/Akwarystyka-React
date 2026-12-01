import PlantCard from '../components/PlantCard.jsx'
import { PLANTS } from '../data/plantData.js'

function PlantsPage() {
  return (
    <main className="section-band">
      <div className="container">
        <h1 className="section-title">Rośliny, które stabilizują zbiornik</h1>
        <div className="accent-line mb-4"></div>

        <div className="row g-4">
          {PLANTS.map((plant) => (
            <PlantCard key={plant.id} plant={plant} />
          ))}
        </div>

        <p className="mt-4 text-muted">
          Kliknij kartę rośliny, aby zobaczyć dodatkową wskazówkę.
        </p>
      </div>
    </main>
  )
}

export default PlantsPage
