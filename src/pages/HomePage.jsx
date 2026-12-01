import Hero from '../components/Hero.jsx'
import HomeGallery from '../components/HomeGallery.jsx'
import MiniGuide from '../components/MiniGuide.jsx'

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

const GUIDE_TOPICS = [
  {
    key: 'start',
    label: 'Start',
    buttonClass: 'btn-outline-primary',
    heading: 'Start akwarium',
    content:
      'Przygotuj filtr, podłoże i rośliny, a ryby wpuść dopiero po dojrzewaniu zbiornika.',
  },
  {
    key: 'woda',
    label: 'Woda',
    buttonClass: 'btn-outline-success',
    heading: 'Parametry wody',
    content:
      'Regularnie kontroluj temperaturę, pH oraz azotyny. Stabilność jest ważniejsza niż szybkie korekty.',
  },
  {
    key: 'swiatlo',
    label: 'Światło',
    buttonClass: 'btn-outline-warning',
    heading: 'Światło',
    content:
      'Rośliny zwykle lubią 7-9 godzin światła dziennie. Nadmiar światła sprzyja glonom.',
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

      <MiniGuide topics={GUIDE_TOPICS} />
    </main>
  )
}

export default HomePage
