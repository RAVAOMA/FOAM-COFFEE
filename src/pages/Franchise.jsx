import SectionHeading from '../components/SectionHeading.jsx'
import FranchisePackageCard from '../components/FranchisePackageCard.jsx'
import StepCard from '../components/StepCard.jsx'
import FranchiseInquiryForm from '../components/FranchiseInquiryForm.jsx'
import { franchisePackages, franchiseSteps } from '../data/franchisePackages.js'
import { siteInfo } from '../data/siteInfo.js'

function Franchise() {
  return (
    <>
      <section className="container py-5">
        <SectionHeading
          title="Open your own Foam Coffee"
          subtitle="Choose the format that fits your space and budget. We handle training, supply and support."
        />
        <div className="row g-4">
          {franchisePackages.map((franchisePackage) => (
            <div className="col-12 col-lg-4" key={franchisePackage.id}>
              <FranchisePackageCard franchisePackage={franchisePackage} />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-body-tertiary py-5">
        <div className="container">
          <SectionHeading title="How it works" subtitle="From first inquiry to grand opening in four steps." />
          <div className="row g-4">
            {franchiseSteps.map((step) => (
              <div className="col-12 col-sm-6 col-lg-3" key={step.id}>
                <StepCard step={step} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-5" id="franchise-inquiry">
        <div className="row g-5">
          <div className="col-12 col-lg-5">
            <h2 className="display-6 fw-bold mb-3">Send us an inquiry</h2>
            <p>
              Tell us a little about yourself and the package you are interested in. We will get
              back to you with next steps.
            </p>
            <p className="text-body-secondary mb-0">
              Prefer email? Write to{' '}
              <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>.
            </p>
          </div>
          <div className="col-12 col-lg-7">
            <FranchiseInquiryForm />
          </div>
        </div>
      </section>
    </>
  )
}

export default Franchise
