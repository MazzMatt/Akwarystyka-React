function Footer({ projectLabel = 'Projekt: Aplikacje internetowe' }) {
  return (
    <footer className="py-4">
      <div className="container d-flex flex-wrap justify-content-between gap-2">
        <span>&copy; 2026 Aqua Zielony Zakątek</span>
        <span>{projectLabel}</span>
      </div>
    </footer>
  )
}

export default Footer
