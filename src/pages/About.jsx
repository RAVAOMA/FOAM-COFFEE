import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading.jsx'
import ValueCard from '../components/ValueCard.jsx'
import TimelineItem from '../components/TimelineItem.jsx'
import TeamMemberCard from '../components/TeamMemberCard.jsx'
import { siteInfo } from '../data/siteInfo.js'
import { coreValues } from '../data/coreValues.js'
import { milestones } from '../data/milestones.js'
import { teamMembers } from '../data/teamMembers.js'

function About() {
  return (
    <>
      <section className="container py-5">
        <SectionHeading
          title="About Foam Coffee"
          subtitle={`Brewing good coffee in the Philippines since ${siteInfo.foundedYear}.`}
        />
        <div className="row align-items-center g-5">
          <div className="col-12 col-lg-6">
            <h3 className="h4 fw-bold mb-3">{siteInfo.story.heading}</h3>
            {siteInfo.story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="col-12 col-lg-6">
            <div className="ratio ratio-4x3">
              <img
                className="object-fit-cover rounded"
                src={siteInfo.story.imageUrl}
                alt="Inside a Foam Coffee branch"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-body-tertiary py-5">
        <div className="container">
          <SectionHeading title="What we stand for" />
          <div className="row g-4">
            {coreValues.map((value) => (
              <div className="col-12 col-md-6 col-lg-3" key={value.id}>
                <ValueCard value={value} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-5">
        <SectionHeading title="Our journey" subtitle="How Foam Coffee has grown so far." />
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8">
            <ol className="list-unstyled mb-0">
              {milestones.map((milestone) => (
                <TimelineItem key={milestone.id} milestone={milestone} />
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-body-tertiary py-5">
        <div className="container">
          <SectionHeading title="Meet the team" subtitle="The people behind every cup." />
          <div className="row g-4">
            {teamMembers.map((member) => (
              <div className="col-12 col-sm-6 col-lg-3" key={member.id}>
                <TeamMemberCard member={member} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-5 text-center">
        <h2 className="display-6 fw-bold">Come say hello</h2>
        <p className="lead">Questions, feedback or partnership ideas? We would love to hear from you.</p>
        <Link className="btn btn-dark btn-lg" to="/contact">
          Contact us
        </Link>
      </section>
    </>
  )
}

export default About
