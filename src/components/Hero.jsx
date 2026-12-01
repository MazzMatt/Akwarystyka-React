function Hero({ title, lead, onNavigate }) {
  const heroBg = `url(${import.meta.env.BASE_URL}img/akwarium-roslinne-tlo.jpg)`

  return (
    <section className="hero" style={{ '--hero-bg': heroBg }}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <h1 className="display-4 fw-bold">{title}</h1>
            <p className="lead col-lg-10">{lead}</p>
            <div className="d-flex flex-wrap gap-2 mt-4">
              <button
                type="button"
                className="btn btn-warning btn-lg"
                onClick={() => onNavigate('akwarium')}
              >
                Zaplanuj zbiornik
              </button>
              <button
                type="button"
                className="btn btn-outline-light btn-lg"
                onClick={() => onNavigate('ryby')}
              >
                Poznaj gatunki
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
