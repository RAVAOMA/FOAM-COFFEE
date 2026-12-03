function ValueCard({ value }) {
  return (
    <div className="card h-100 border-0 bg-body-tertiary">
      <div className="card-body">
        <h3 className="h5 card-title">{value.title}</h3>
        <p className="card-text text-body-secondary mb-0">{value.description}</p>
      </div>
    </div>
  )
}

export default ValueCard
