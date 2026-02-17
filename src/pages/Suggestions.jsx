import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { JobsContext } from "../context/JobsContext";
import professionals from "../data/ProfessionalsData";
import { matchProfessionals } from "../utils/matchProfessionals";

const Suggestions = () => {
  const { latestJob, inviteProfessional } = useContext(JobsContext);
  const navigate = useNavigate();

  if (!latestJob) return <p>No job found.</p>;

  const suggestions = matchProfessionals(latestJob, professionals);

  // SMART MATCH EXPLANATION
  const getMatchReasons = (job, pro) => {
    const reasons = [];

    if (pro.category?.toLowerCase().includes(job.category.toLowerCase())) {
      reasons.push("Category match");
    }

    if (
      job.location &&
      pro.location &&
      job.location.toLowerCase().includes(pro.location.toLowerCase())
    ) {
      reasons.push("Same location");
    }

    const sharedSkills = pro.skills.filter((skill) =>
      (job.description + job.title).toLowerCase().includes(skill),
    );

    if (sharedSkills.length > 0) {
      reasons.push(`Shared skills: ${sharedSkills.join(", ")}`);
    }

    if (pro.rating >= 4) {
      reasons.push("Highly rated professional");
    }

    return reasons;
  };

  const handleInvite = (pro) => {
    inviteProfessional({
      professionalId: pro.id,
      jobId: latestJob.id,
      name: pro.name,
    });

    alert("Invitation sent!");
  };

  return (
    <div className="container mt-4">
      <h2>Recommended Professionals</h2>

      {suggestions.map((pro) => (
        <div key={pro.id} className="card p-3 mb-3 shadow-sm">
          <h5>{pro.name}</h5>
          <p>
            Status:{" "}
            <span
              className={`badge ${
                pro.availability === "Available"
                  ? "bg-success"
                  : pro.availability === "Busy"
                    ? "bg-warning text-dark"
                    : "bg-secondary"
              }`}
            >
              {pro.availability}
            </span>
          </p>

          <p>Match Score: {pro.matchScore}%</p>
          <p>{pro.role}</p>
          <p>⭐ {pro.rating}</p>

          {/* MATCH EXPLANATION */}
          <div className="bg-light p-2 rounded mb-2">
            <strong>Why this match:</strong>
            <ul className="mb-0">
              {getMatchReasons(latestJob, pro).map((reason, i) => (
                <li key={i}>{reason}</li>
              ))}
            </ul>
          </div>

          <div className="d-flex gap-2 mt-2">
            <button
              className="btn btn-outline-dark"
              onClick={() => navigate(`/profile/${pro.id}`)}
            >
              View Profile
            </button>

            <button
              className="btn btn-outline-secondary"
              onClick={() => navigate("/messages")}
            >
              Message
            </button>

            <button className="btn btn-dark" onClick={() => handleInvite(pro)}>
              Invite
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Suggestions;
