function BranchCard({ branch, showDirections = false }) {
  const fullAddress = `${branch.streetAddress}, ${branch.city}, ${branch.province} ${branch.postalCode}`
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `Foam Coffee ${fullAddress}`,
  )}`

  return (
    <div className="card h-100">
      <div className="ratio ratio-4x3">
        <img
          className="card-img-top object-fit-cover"
          src={branch.imageUrl}
          alt={`${branch.name} branch`}
          loading="lazy"
        />
      </div>
      <div className="card-body d-flex flex-column">
        <h3 className="h5 card-title">{branch.name}</h3>
        <p className="card-text text-body-secondary">{fullAddress}</p>
        <div>
          <span
            className={`badge ${branch.isOpen24Hours ? 'text-bg-success' : 'text-bg-secondary'}`}
          >
            {branch.openingHours}
          </span>
        </div>
        {showDirections && (
          <a
            className="btn btn-outline-dark btn-sm mt-3 align-self-start"
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
          >
            Get directions
          </a>
        )}
      </div>
    </div>
  )
}

export default BranchCard
