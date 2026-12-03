function StepCard({ step }) {
  return (
    <div className="card h-100 border-0 bg-body-tertiary">
      <div className="card-body">
        <span className="badge rounded-pill text-bg-dark fs-6 mb-3">{step.stepNumber}</span>
        <h3 className="h5 card-title">{step.title}</h3>
        <p className="card-text text-body-secondary mb-0">{step.description}</p>
      </div>
    </div>
  )
}

export default StepCard
