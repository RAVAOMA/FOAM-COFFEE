function BranchCard({ branch }) {
  const fullAddress = `${branch.streetAddress}, ${branch.city}, ${branch.province} ${branch.postalCode}`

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
      <div className="card-body">
        <h3 className="h5 card-title">{branch.name}</h3>
        <p className="card-text text-body-secondary">{fullAddress}</p>
        <span className={`badge ${branch.isOpen24Hours ? 'text-bg-success' : 'text-bg-secondary'}`}>
          {branch.openingHours}
        </span>
      </div>
    </div>
  )
}

export default BranchCard
