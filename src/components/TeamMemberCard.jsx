function TeamMemberCard({ member }) {
  return (
    <div className="card h-100 text-center">
      <div className="ratio ratio-1x1">
        <img
          className="card-img-top object-fit-cover"
          src={member.imageUrl}
          alt={member.fullName}
          loading="lazy"
        />
      </div>
      <div className="card-body">
        <h3 className="h5 card-title mb-0">{member.fullName}</h3>
        <p className="text-body-secondary fw-semibold">{member.role}</p>
        <p className="card-text small mb-0">{member.bio}</p>
      </div>
    </div>
  )
}

export default TeamMemberCard
