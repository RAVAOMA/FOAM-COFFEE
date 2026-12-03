function TimelineItem({ milestone }) {
  return (
    <li className="row g-3 pb-4">
      <div className="col-3 col-md-2 text-end">
        <span className="h4 fw-bold">{milestone.year}</span>
      </div>
      <div className="col-9 col-md-10 border-start ps-4">
        <h3 className="h5">{milestone.title}</h3>
        <p className="text-body-secondary mb-0">{milestone.description}</p>
      </div>
    </li>
  )
}

export default TimelineItem
