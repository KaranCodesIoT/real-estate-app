import jobs from "../data/jobs";

const MyJobs = () => {
  return (
    <div className="container mt-4">
      <h2 className="mb-4">My Posted Jobs</h2>

      <div className="row">
        {jobs.map((job) => (
          <div className="col-md-6 mb-4" key={job.id}>
            <div className="card p-3 shadow-sm">
              <h5>{job.title}</h5>
              <p>📍 {job.location}</p>
              <p>💰 {job.budget}</p>

              <div className="d-flex justify-content-between align-items-center">
                <span className="badge bg-secondary">3 Applicants</span>

                <button
                  className="btn btn-dark"
                  onClick={() => (window.location.href = "/applicants")}
                >
                  View Applicants
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyJobs;
