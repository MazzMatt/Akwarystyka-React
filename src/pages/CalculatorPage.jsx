import { useState } from 'react'
import CalculatorForm from '../components/CalculatorForm.jsx'
import FishStorageList from '../components/FishStorageList.jsx'

function CalculatorPage() {
  const [result, setResult] = useState(null)

  return (
    <main className="section-band">
      <div className="container">
        <h1 className="section-title">Kalkulator litrażu i obsady</h1>
        <div className="accent-line mb-4"></div>

        <div className="row g-4">
          <section className="col-lg-6">
            <CalculatorForm onCalculate={setResult} />
          </section>

          <section className="col-lg-6">
            <div className="result-box p-4 mb-4" id="wynikKalkulatora">
              {!result && 'Wynik pojawi się po kliknięciu przycisku.'}
              {result?.error && result.error}
              {result?.summary && (
                <>
                  <strong>{result.summary}</strong>
                  <br />
                  Podmieniaj około {result.waterChange} l wody tygodniowo.
                </>
              )}
            </div>
            <FishStorageList />
          </section>
        </div>
      </div>
    </main>
  )
}

export default CalculatorPage
