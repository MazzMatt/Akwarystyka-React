import { useState } from 'react'

function MiniGuide({ title = 'Mini poradnik SPA', topics }) {
  const [activeKey, setActiveKey] = useState(topics[0]?.key || 'start')

  const activeTopic =
    topics.find((topic) => topic.key === activeKey) || topics[0]

  return (
    <section className="section-band bg-white">
      <div className="container">
        <div className="d-flex align-items-end justify-content-between gap-3 flex-wrap mb-4">
          <div>
            <h2 className="section-title">{title}</h2>
            <div className="accent-line"></div>
          </div>
          <div className="btn-group" role="group" aria-label="Tematy poradnika">
            {topics.map((topic) => (
              <button
                key={topic.key}
                type="button"
                className={`btn ${topic.buttonClass}${activeTopic.key === topic.key ? ' active' : ''}`}
                onClick={() => setActiveKey(topic.key)}
              >
                {topic.label}
              </button>
            ))}
          </div>
        </div>

        <div
          id="blokSpa"
          className={`result-box wynik-poradnika poradnik-${activeTopic.key} p-4`}
        >
          <h3>{activeTopic.heading}</h3>
          <p className="mb-0">{activeTopic.content}</p>
        </div>
      </div>
    </section>
  )
}

export default MiniGuide
