import SetupCarousel from '../components/SetupCarousel.jsx'
import LocationPanel from '../components/LocationPanel.jsx'

const SETUP_SLIDES = [
  {
    image: 'img/akwarium-slodkowodne.jpg',
    alt: 'Akwarium',
    title: 'Sprzęt dobrany do litrażu',
    description:
      'Filtr i grzałka powinny pracować stabilnie, zanim w akwarium pojawią się pierwsze ryby.',
  },
  {
    image: 'img/anubias.jpg',
    alt: 'Rośliny w akwarium',
    title: 'Rośliny od pierwszego dnia',
    description:
      'Żywe rośliny pomagają ustabilizować zbiornik i tworzą naturalne kryjówki.',
  },
  {
    image: 'img/razbora-klinowa.jpg',
    alt: 'Razbora',
    title: 'Obsada dopiero po dojrzewaniu',
    description:
      'Ryby wpuszczaj stopniowo, gdy filtr i parametry wody są już stabilne.',
  },
]

const START_SCHEDULE = [
  'Ustaw akwarium z dala od bezpośredniego słońca.',
  'Wsyp podłoże, posadź rośliny i uruchom filtr.',
  'Odczekaj kilka tygodni, obserwuj parametry wody.',
  'Dodawaj ryby stopniowo, zaczynając od odpornych gatunków stadnych.',
]

function AquariumPage() {
  return (
    <main className="section-band">
      <div className="container">
        <h1 className="section-title">Zakładanie akwarium krok po kroku</h1>
        <div className="accent-line mb-4"></div>

        <SetupCarousel slides={SETUP_SLIDES} />

        <div className="row g-4">
          <section className="col-12">
            <div className="info-card bg-white p-4">
              <h2 className="h4">Harmonogram startu</h2>
              <ol className="mb-0">
                {START_SCHEDULE.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </section>
          <LocationPanel />
        </div>
      </div>
    </main>
  )
}

export default AquariumPage
