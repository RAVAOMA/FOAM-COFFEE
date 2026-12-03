import SectionHeading from '../components/SectionHeading.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { siteInfo } from '../data/siteInfo.js'
import { branches } from '../data/branches.js'

function Contact() {
  return (
    <section className="container py-5">
      <SectionHeading
        title="Contact us"
        subtitle="Questions, feedback or ideas? Send us a message or visit any branch."
      />

      <div className="row g-5">
        <div className="col-12 col-lg-5">
          <h3 className="h5 fw-bold">Get in touch</h3>
          <ul className="list-unstyled mb-4">
            <li>
              Email: <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
            </li>
            <li>Phone: {siteInfo.phoneNumber}</li>
            <li>Based in {siteInfo.headquarters}</li>
          </ul>

          <h3 className="h5 fw-bold">Branch hours</h3>
          <ul className="list-unstyled mb-0">
            {branches.map((branch) => (
              <li className="mb-2" key={branch.id}>
                <span className="fw-semibold">{branch.name}</span>
                <br />
                <span className="text-body-secondary">{branch.openingHours}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-12 col-lg-7">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

export default Contact
