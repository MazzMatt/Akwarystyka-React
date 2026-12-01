function FishCard({ fish }) {
  return (
    <article className="col-md-4">
      <div className="card fish-card h-100">
        <img
          src={`${import.meta.env.BASE_URL}${fish.image}`}
          className="card-img-top"
          alt={fish.name}
        />
        <div className="card-body">
          <h2 className="h5">{fish.name}</h2>
          <p>{fish.description}</p>
          <span className={`badge ${fish.badgeClass}`}>{fish.badge}</span>
        </div>
      </div>
    </article>
  )
}

export default FishCard
