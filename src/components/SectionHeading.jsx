function SectionHeading({ title, subtitle = '', isCentered = true }) {
  return (
    <div className={`mb-4 ${isCentered ? 'text-center' : ''}`}>
      <h2 className="display-6 fw-bold">{title}</h2>
      {subtitle && <p className="lead text-body-secondary mb-0">{subtitle}</p>}
    </div>
  )
}

export default SectionHeading
