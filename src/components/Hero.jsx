import { Link } from 'react-router-dom'

function Hero({ title, subtitle, imageUrl, primaryAction, secondaryAction }) {
  return (
    <section className="position-relative text-white bg-dark overflow-hidden">
      <img
        className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
        src={imageUrl}
        alt=""
      />
      <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"></div>

      <div className="container position-relative py-5">
        <div className="row">
          <div className="col-lg-7 py-5 my-5">
            <p className="lead mb-2">{subtitle}</p>
            <h1 className="display-3 fw-bold">{title}</h1>
            <div className="d-flex flex-wrap gap-2 mt-4">
              {primaryAction && (
                <Link className="btn btn-light btn-lg" to={primaryAction.path}>
                  {primaryAction.label}
                </Link>
              )}
              {secondaryAction && (
                <Link className="btn btn-outline-light btn-lg" to={secondaryAction.path}>
                  {secondaryAction.label}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
