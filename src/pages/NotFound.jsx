import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading.jsx'

function NotFound() {
  return (
    <section className="container py-5 text-center">
      <SectionHeading
        title="Page not found"
        subtitle="The page you are looking for does not exist or has moved."
      />
      <Link className="btn btn-dark" to="/">
        Back to home
      </Link>
    </section>
  )
}

export default NotFound
