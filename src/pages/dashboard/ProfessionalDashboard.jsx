import { useContext } from "react";
import { JobsContext } from "../../context/JobsContext";
import DashboardLayout from "./DashboardLayout";
import { useNavigate } from "react-router-dom";

const ProfessionalDashboard = () => {
  const navigate = useNavigate();
  const { jobs, applications } = useContext(JobsContext);
  const { invitations } = useContext(JobsContext);

  const hiredJobs = jobs.filter((j) => j.status === "hired");

  return (
    <DashboardLayout>
      <h2 className="mb-4">Professional Dashboard</h2>

      {/* Stats */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card p-3 shadow-sm text-center">
            <h5>Jobs Applied</h5>
            <p>{applications.length}</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow-sm text-center">
            <h5>Available Jobs</h5>
            <p>{jobs.length}</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow-sm text-center">
            <h5>Active Projects</h5>
            <p>{hiredJobs.length}</p>
          </div>
        </div>
      </div>
      <h4 className="mt-4">
        Invitations
        <span className="badge bg-dark ms-2">{invitations.length}</span>
      </h4>

      {invitations.length === 0 && <p>No invitations yet.</p>}

      {invitations.map((inv, i) => (
        <div
          key={i}
          className="card p-2 mb-2"
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/messages")}
        >
          Invited to job #{inv.jobId}
        </div>
      ))}
      <div className="col-md-4">
  <div className="card p-3 shadow-sm text-center">
    <h5>Messages</h5>
    <p>1</p>
  </div>
</div>


      {/* Actions */}
      <button className="btn btn-dark" onClick={() => navigate("/jobs")}>
        Browse Jobs
      </button>
    </DashboardLayout>
  );
};

export default ProfessionalDashboard;
