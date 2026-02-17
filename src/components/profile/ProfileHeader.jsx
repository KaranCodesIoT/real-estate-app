const ProfileHeader = ({ profile }) => {
  return (
    <div className="card p-4 text-center">
  <img
    src="https://i.pravatar.cc/120"
    className="rounded-circle mb-3"
    alt="profile"
  />

  <h3>
    Ravi Construction
    <span className="badge bg-success ms-2">Verified</span>
  </h3>

  <p className="text-muted">Contractor • Mumbai</p>

  <div className="d-flex justify-content-center gap-4 mb-3">
    <div>
      <strong>{followers[id] || 0}</strong>
      <div>Followers</div>
    </div>

    <div>
      <strong>12</strong>
      <div>Projects</div>
    </div>

    <div>
      <strong>4.5</strong>
      <div>Rating</div>
    </div>
  </div>

  <button
    className="btn btn-dark"
    onClick={() => followUser(id)}
  >
    Follow
  </button>
</div>

  );
};

export default ProfileHeader;
