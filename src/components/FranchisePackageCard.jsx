import { formatPrice } from '../utils/formatPrice.js'

function FranchisePackageCard({ franchisePackage }) {
  const { name, description, investmentRange, floorAreaSqm, inclusions, isMostPopular } =
    franchisePackage

  return (
    <div className={`card h-100 ${isMostPopular ? 'border-dark border-2' : ''}`}>
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start gap-2">
          <h3 className="h4 card-title">{name}</h3>
          {isMostPopular && <span className="badge text-bg-dark">Most popular</span>}
        </div>
        <p className="text-body-secondary">{description}</p>
        <p className="h5 mb-1">
          {formatPrice(investmentRange.minimum)} – {formatPrice(investmentRange.maximum)}
        </p>
        <p className="small text-body-secondary">Estimated investment, about {floorAreaSqm} sqm</p>
        <ul className="list-unstyled flex-grow-1">
          {inclusions.map((inclusion) => (
            <li key={inclusion} className="mb-1">
              {inclusion}
            </li>
          ))}
        </ul>
        <a
          className={`btn ${isMostPopular ? 'btn-dark' : 'btn-outline-dark'}`}
          href="#franchise-inquiry"
        >
          Start an inquiry
        </a>
      </div>
    </div>
  )
}

export default FranchisePackageCard
