import { useState, useContext } from "react";
import { JobsContext } from "../context/JobsContext";

const Jobs = () => {
  const { jobs, applyToJob } = useContext(JobsContext);

  const [selectedJob, setSelectedJob] = useState(null);
  const [message, setMessage] = useState("");
  const [portfolio, setPortfolio] = useState("");

  const applyJob = () => {
    applyToJob({
      jobId: selectedJob.id,
      message,
      portfolio,
    });

    alert("Application submitted!");

    setSelectedJob(null);
    setMessage("");
    setPortfolio("");
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Available Jobs</h2>

      {jobs.length === 0 && <p>No jobs available yet.</p>}

      <div className="row">
        {jobs.map((job) => (
          <div className="col-md-4 mb-4" key={job.id}>
            <div className="card p-3 shadow-sm">
              <h5>{job.title}</h5>
              <p className="text-muted">{job.category}</p>
              <p>📍 {job.location}</p>
              <p>💰 {job.budget}</p>

              <button
                className="btn btn-dark"
                onClick={() => setSelectedJob(job)}
              >
                Apply
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Application Modal */}
      {selectedJob && (
        <div className="modal-backdrop-custom">
          <div className="modal-card">
            <h4>Apply for Job</h4>
            <p>{selectedJob.title}</p>

            <textarea
              className="form-control mb-3"
              placeholder="Write a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <input
              className="form-control mb-3"
              placeholder="Portfolio link"
              value={portfolio}
              onChange={(e) => setPortfolio(e.target.value)}
            />

            <div className="d-flex gap-2">
              <button className="btn btn-dark" onClick={applyJob}>
                Submit
              </button>

              <button
                className="btn btn-secondary"
                onClick={() => setSelectedJob(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Jobs;
