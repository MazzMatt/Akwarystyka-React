import { useState } from 'react'
import ContactForm from '../components/ContactForm.jsx'

function ContactPage() {
  const [submission, setSubmission] = useState(null)

  return (
    <main className="section-band">
      <div className="container">
        <h1 className="section-title">Kontakt z doradcą akwarystycznym</h1>
        <div className="accent-line mb-4"></div>

        <div className="row g-4">
          <section className="col-lg-7">
            <ContactForm onSuccess={setSubmission} />
          </section>

          <aside className="col-lg-5">
            <div className="result-box p-4" id="podsumowanieKontaktu">
              {submission ? (
                <>
                  <strong>Dziękujemy!</strong> Odebrano wiadomość od{' '}
                  {submission.imie} w temacie: {submission.temat}.
                </>
              ) : (
                'Po poprawnym wysłaniu formularza pojawi się tu podsumowanie.'
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}

export default ContactPage
