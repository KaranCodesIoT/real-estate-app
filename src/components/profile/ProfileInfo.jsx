import React from "react";

const ProfileInfo = ({ profile }) => {
  return (
    <div className="card p-3 mt-3">
      <h4>About</h4>
      <p>
        Experienced {profile.role} based in {profile.location}. Skilled in
        delivering high-quality work and managing projects efficiently.
      </p>

      <h5 className="mt-3">Skills</h5>
      <div className="d-flex flex-wrap gap-2">
        {profile.skills.map((skill, index) => (
          <span key={index} className="badge bg-secondary">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProfileInfo;
