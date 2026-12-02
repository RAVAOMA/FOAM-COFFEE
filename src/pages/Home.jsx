import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import OfferingCard from '../components/OfferingCard.jsx'
import MenuItemCard from '../components/MenuItemCard.jsx'
import BranchCard from '../components/BranchCard.jsx'
import TeamMemberCard from '../components/TeamMemberCard.jsx'
import TestimonialCard from '../components/TestimonialCard.jsx'
import { siteInfo } from '../data/siteInfo.js'
import { offerings } from '../data/offerings.js'
import { menuItems } from '../data/menuItems.js'
import { branches } from '../data/branches.js'
import { teamMembers } from '../data/teamMembers.js'
import { testimonials } from '../data/testimonials.js'

function Home() {
  const bestSellers = menuItems.filter((item) => item.isBestSeller)
  const getBranchName = (branchId) =>
    branches.find((branch) => branch.id === branchId)?.name ?? ''

  return (
    <>
      <Hero
        title={siteInfo.tagline}
        subtitle={siteInfo.subtitle}
        imageUrl={siteInfo.heroImageUrl}
        primaryAction={{ label: 'View our menu', path: '/menu' }}
        secondaryAction={{ label: 'Find a branch', path: '/branches' }}
      />

      <section className="container py-5">
        <div className="row align-items-center g-5">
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
          <div className="col-12 col-lg-6">
            <h2 className="display-6 fw-bold mb-3">{siteInfo.story.heading}</h2>
            {siteInfo.story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="row text-center mt-4 g-3">
              {siteInfo.stats.map((stat) => (
                <div className="col-4" key={stat.id}>
                  <p className="display-6 fw-bold mb-0">{stat.value}</p>
                  <p className="small text-body-secondary mb-0">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-body-tertiary py-5">
        <div className="container">
          <SectionHeading
            title="What we serve"
            subtitle="Fresh coffee, baked goods and hearty meals, from morning to midnight."
          />
          <div className="row g-4">
            {offerings.map((offering) => (
              <div className="col-12 col-md-6 col-lg-4" key={offering.id}>
                <OfferingCard offering={offering} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-5">
        <SectionHeading title="Guest favorites" subtitle="The drinks and plates our regulars order most." />
        <div className="row g-4">
          {bestSellers.map((item) => (
            <div className="col-12 col-sm-6 col-lg-3" key={item.id}>
              <MenuItemCard item={item} />
            </div>
          ))}
        </div>
        <div className="text-center mt-4">
          <Link className="btn btn-dark" to="/menu">
            See the full menu
          </Link>
        </div>
      </section>

      <section className="bg-body-tertiary py-5">
        <div className="container">
          <SectionHeading
            title="Visit a branch"
            subtitle="Four locations across Benguet, Pampanga and Rizal."
          />
          <div className="row g-4">
            {branches.map((branch) => (
              <div className="col-12 col-sm-6 col-lg-3" key={branch.id}>
                <BranchCard branch={branch} />
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <Link className="btn btn-dark" to="/branches">
              View all branches
            </Link>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <SectionHeading title="Meet the team" subtitle="The people behind every cup." />
        <div className="row g-4">
          {teamMembers.map((member) => (
            <div className="col-12 col-sm-6 col-lg-3" key={member.id}>
              <TeamMemberCard member={member} />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-body-tertiary py-5">
        <div className="container">
          <SectionHeading title="What guests say" />
          <div className="row g-4">
            {testimonials.map((testimonial) => (
              <div className="col-12 col-md-4" key={testimonial.id}>
                <TestimonialCard
                  testimonial={testimonial}
                  branchName={getBranchName(testimonial.branchId)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-dark text-white py-5" data-bs-theme="dark">
        <div className="container text-center">
          <h2 className="display-6 fw-bold">Want to open a Foam Coffee?</h2>
          <p className="lead">Learn about our franchise packages and how to get started.</p>
          <Link className="btn btn-light btn-lg" to="/franchise">
            Explore franchising
          </Link>
        </div>
      </section>
    </>
  )
}

export default Home
