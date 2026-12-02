import { useState } from 'react'

const INITIAL_VALUES = {
  imie: '',
  email: '',
  temat: '',
  wiadomosc: '',
  zgoda: false,
}

const NAME_PATTERN = /^[A-Za-zĄąĆćĘęŁłŃńÓóŚśŹźŻż ]{3,}$/
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function ContactForm({ onSuccess }) {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target
    setValues((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {
      imie: NAME_PATTERN.test(values.imie.trim())
        ? ''
        : 'Podaj imię lub nazwę, min. 3 znaki.',
      email: EMAIL_PATTERN.test(values.email.trim())
        ? ''
        : 'Podaj poprawny adres e-mail.',
      temat: values.temat ? '' : 'Wybierz temat wiadomości.',
      wiadomosc:
        values.wiadomosc.trim().length >= 12
          ? ''
          : 'Wiadomość powinna mieć min. 12 znaków.',
      zgoda: values.zgoda ? '' : 'Zaznacz zgodę na kontakt zwrotny.',
    }

    setErrors(nextErrors)

    const hasError = Object.values(nextErrors).some(Boolean)
    if (hasError) return

    onSuccess({
      imie: values.imie.trim(),
      temat: values.temat,
    })

    setValues(INITIAL_VALUES)
    setErrors({})
  }

  const handleReset = () => {
    setValues(INITIAL_VALUES)
    setErrors({})
  }

  return (
    <div className="info-card bg-white p-4">
      <form
        id="formularzKontaktowy"
        onSubmit={handleSubmit}
        onReset={handleReset}
        noValidate
      >
        <fieldset>
          <legend>Dane wiadomości</legend>

          <label className="form-label" htmlFor="imie">
            Imię lub nazwa
          </label>
          <input
            className="form-control"
            type="text"
            id="imie"
            name="imie"
            required
            title="Minimum 3 znaki"
            value={values.imie}
            onChange={handleChange}
          />
          <div id="bladImienia" className="error">
            {errors.imie}
          </div>

          <label className="form-label" htmlFor="email">
            E-mail
          </label>
          <input
            className="form-control"
            type="email"
            id="email"
            name="email"
            required
            value={values.email}
            onChange={handleChange}
          />
          <div id="bladEmaila" className="error">
            {errors.email}
          </div>

          <label className="form-label" htmlFor="temat">
            Temat
          </label>
          <select
            className="form-select"
            id="temat"
            name="temat"
            required
            value={values.temat}
            onChange={handleChange}
          >
            <option value="">Wybierz temat</option>
            <option value="Dobór obsady">Dobór obsady</option>
            <option value="Rośliny i nawożenie">Rośliny i nawożenie</option>
            <option value="Problem z parametrami">Problem z parametrami</option>
          </select>
          <div id="bladTematu" className="error">
            {errors.temat}
          </div>

          <label className="form-label" htmlFor="wiadomosc">
            Wiadomość
          </label>
          <textarea
            className="form-control"
            id="wiadomosc"
            name="wiadomosc"
            rows="5"
            minLength="12"
            required
            value={values.wiadomosc}
            onChange={handleChange}
          ></textarea>
          <div id="bladWiadomosci" className="error">
            {errors.wiadomosc}
          </div>

          <div className="form-check my-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="zgoda"
              name="zgoda"
              checked={values.zgoda}
              onChange={handleChange}
              required
            />
            <label className="form-check-label" htmlFor="zgoda">
              Zgadzam się na kontakt zwrotny.
            </label>
          </div>
          {errors.zgoda && <div className="error mb-2">{errors.zgoda}</div>}

          <div className="d-flex flex-wrap gap-2">
            <button className="btn btn-primary" type="submit">
              Wyślij
            </button>
            <button className="btn btn-outline-secondary" type="reset">
              Wyczyść
            </button>
          </div>
        </fieldset>
      </form>
    </div>
  )
}

export default ContactForm
