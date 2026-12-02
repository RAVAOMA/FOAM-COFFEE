import { formatPrice } from '../utils/formatPrice.js'

function MenuItemCard({ item }) {
  return (
    <div className="card h-100">
      <div className="ratio ratio-4x3">
        <img
          className="card-img-top object-fit-cover"
          src={item.imageUrl}
          alt={item.name}
          loading="lazy"
        />
      </div>
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start gap-2">
          <h3 className="h5 card-title mb-1">{item.name}</h3>
          {item.isBestSeller && <span className="badge text-bg-warning">Best seller</span>}
        </div>
        <p className="card-text text-body-secondary flex-grow-1">{item.description}</p>
        <p className="fw-bold mb-0">{formatPrice(item.price)}</p>
      </div>
    </div>
  )
}

export default MenuItemCard
