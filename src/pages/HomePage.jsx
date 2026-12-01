import Hero from '../components/Hero.jsx'
import HomeGallery from '../components/HomeGallery.jsx'

const HOME_SLIDES = [
  {
    image: 'img/neon-innesa.jpg',
    title: 'Neon Innesa',
    latin: 'Paracheirodon innesi',
  },
  {
    image: 'img/gupik.jpg',
    title: 'Gupik',
    latin: 'Poecilia reticulata',
  },
  {
    image: 'img/kirys-panda.jpg',
    title: 'Kirys panda',
    latin: 'Corydoras panda',
  },
]

function HomePage({ onNavigate }) {
  return (
    <main>
      <Hero
        title="Aqua Zielony Zakątek"
        lead="Twój przewodnik po rybach, roślinach, sprzęcie i codziennej pielęgnacji akwarium."
        onNavigate={onNavigate}
      />

      <section className="section-band">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <h2 className="section-title">Akwarium, które żyje spokojnie</h2>
              <div className="accent-line mb-3"></div>
              <p>
                Najładniejsze zbiorniki nie powstają z pośpiechu. Potrzebują
                dojrzałego filtra, dobranych roślin, cierpliwego światła i ryb,
                które pasują do siebie temperamentem.
              </p>
              <p>
                Właściwy dobór obsady jest kluczowy dla zachowania stabilności
                każdego zbiornika. Najlepiej sprawdzają się niewielkie ryby
                ławicowe oraz krewetki, które nie tylko zdobią akwarium, ale też
                pomagają w naturalnym utrzymaniu czystości.
              </p>
            </div>
            <div className="col-lg-6">
              <HomeGallery slides={HOME_SLIDES} />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default HomePage
