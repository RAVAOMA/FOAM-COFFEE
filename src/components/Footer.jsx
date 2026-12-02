import { Link } from 'react-router-dom'
import { navLinks } from '../data/navLinks.js'
import { siteInfo } from '../data/siteInfo.js'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark text-light py-5 mt-auto" data-bs-theme="dark">
      <div className="container">
        <div className="row g-4">
          <div className="col-12 col-md-5">
            <h2 className="h5 fw-bold">{siteInfo.name}</h2>
            <p className="text-body-secondary mb-0">{siteInfo.tagline}</p>
          </div>

          <div className="col-6 col-md-3">
            <h3 className="h6 fw-bold">Explore</h3>
            <ul className="list-unstyled mb-0">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link className="link-light link-underline-opacity-0" to={link.path}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-md-4">
            <h3 className="h6 fw-bold">Contact us</h3>
            <ul className="list-unstyled mb-0">
              <li>{siteInfo.headquarters}</li>
              <li>{siteInfo.phoneNumber}</li>
              <li>
                <a className="link-light" href={`mailto:${siteInfo.email}`}>
                  {siteInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-4" />
        <p className="small text-body-secondary mb-0">
          © {currentYear} {siteInfo.name}. This is a student redesign project using dummy data.
        </p>
      </div>
    </footer>
  )
}

export default Footer
