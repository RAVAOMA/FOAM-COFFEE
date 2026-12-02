function OfferingCard({ offering }) {
  return (
    <div className="card h-100">
      <div className="ratio ratio-4x3">
        <img
          className="card-img-top object-fit-cover"
          src={offering.imageUrl}
          alt={offering.title}
          loading="lazy"
        />
      </div>
      <div className="card-body">
        <h3 className="h5 card-title">{offering.title}</h3>
        <p className="card-text text-body-secondary mb-0">{offering.description}</p>
      </div>
    </div>
  )
}

export default OfferingCard
