import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { JobsContext } from "../context/JobsContext";

const Applicants = () => {
  const navigate = useNavigate();
  const { applications, hireProfessional } = useContext(JobsContext);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Applicants</h2>

      {applications.map((app, index) => (
        <div className="card p-3 mb-3 shadow-sm" key={index}>
          <p>Job ID: {app.jobId}</p>
          <p>{app.message}</p>

          <a href={app.portfolio} target="_blank">
            View Portfolio
          </a>

          <div className="mt-3">
            <button
              className="btn btn-outline-dark me-2"
              onClick={() => navigate(`/profile/${app.jobId}`)}
            >
              View Profile
            </button>

            <button
              className="btn btn-dark"
              onClick={() => {
                hireProfessional(app.jobId);
                alert("Professional hired!");
              }}
            >
              Hire
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Applicants;
