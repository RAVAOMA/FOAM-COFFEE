function TestimonialCard({ testimonial, branchName }) {
  const filledStars = '★'.repeat(testimonial.rating)
  const emptyStars = '☆'.repeat(5 - testimonial.rating)

  return (
    <figure className="card h-100 mb-0">
      <blockquote className="card-body mb-0">
        <p className="text-warning fs-5 mb-2" aria-label={`${testimonial.rating} out of 5 stars`}>
          {filledStars}
          {emptyStars}
        </p>
        <p className="mb-0">{testimonial.comment}</p>
      </blockquote>
      <figcaption className="card-footer text-body-secondary small">
        {testimonial.customerName}, {branchName} branch
      </figcaption>
    </figure>
  )
}

export default TestimonialCard
