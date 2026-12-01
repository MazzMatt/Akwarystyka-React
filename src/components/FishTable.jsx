function FishTable({ rows }) {
  return (
    <section className="mt-5">
      <h2 className="h4 section-title">Tabela wymagań</h2>
      <div className="table-responsive">
        <table className="table table-aqua align-middle">
          <thead>
            <tr>
              <th>Gatunek</th>
              <th>Minimalna grupa</th>
              <th>Temperatura</th>
              <th>Poziom trudności</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{row.species}</td>
                <td>{row.minGroup}</td>
                <td>{row.temperature}</td>
                <td>{row.difficulty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default FishTable
