import { useState } from 'react'
import { PlanAkwarium } from '../utils/PlanAkwarium.js'

function CalculatorForm({ onCalculate }) {
  const [dlugosc, setDlugosc] = useState('')
  const [szerokosc, setSzerokosc] = useState('')
  const [wysokosc, setWysokosc] = useState('')
  const [styl, setStyl] = useState('towarzyskie')

  const handleSubmit = (event) => {
    event.preventDefault()

    const plan = new PlanAkwarium(dlugosc, szerokosc, wysokosc, styl)

    if (!dlugosc || !szerokosc || !wysokosc || plan.objetosc() <= 0) {
      onCalculate({ error: 'Uzupełnij wszystkie wymiary akwarium.' })
      return
    }

    onCalculate({
      summary: plan.podsumowanie(),
      waterChange: plan.podmianaTygodniowa(),
    })
  }

  return (
    <div className="info-card bg-white p-4">
      <form onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend>Wymiary zbiornika</legend>

          <label className="form-label" htmlFor="dlugosc">
            Długość w cm
          </label>
          <input
            className="form-control mb-3"
            type="number"
            id="dlugosc"
            min="20"
            max="250"
            value={dlugosc}
            onChange={(e) => setDlugosc(e.target.value)}
            required
          />

          <label className="form-label" htmlFor="szerokosc">
            Szerokość w cm
          </label>
          <input
            className="form-control mb-3"
            type="number"
            id="szerokosc"
            min="20"
            max="120"
            value={szerokosc}
            onChange={(e) => setSzerokosc(e.target.value)}
            required
          />

          <label className="form-label" htmlFor="wysokosc">
            Wysokość w cm
          </label>
          <input
            className="form-control mb-3"
            type="number"
            id="wysokosc"
            min="20"
            max="120"
            value={wysokosc}
            onChange={(e) => setWysokosc(e.target.value)}
            required
          />

          <label className="form-label" htmlFor="styl">
            Styl akwarium
          </label>
          <select
            className="form-select mb-3"
            id="styl"
            value={styl}
            onChange={(e) => setStyl(e.target.value)}
          >
            <option value="towarzyskie">Towarzyskie</option>
            <option value="roslinne">Roślinne</option>
            <option value="krewetkarium">Krewetkarium</option>
          </select>

          <button className="btn btn-primary" id="przyciskOblicz" type="submit">
            Oblicz
          </button>
        </fieldset>
      </form>
    </div>
  )
}

export default CalculatorForm
