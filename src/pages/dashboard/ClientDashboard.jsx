import DashboardLayout from "./DashboardLayout";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { JobsContext } from "../../context/JobsContext";


const ClientDashboard = () => {
  const navigate = useNavigate();
  const { jobs, applications } = useContext(JobsContext);

const hiredJobs = jobs.filter((j) => j.status === "hired");


  return (
    <DashboardLayout>
      <h2 className="mb-4">Client Dashboard</h2>

      {/* Dashboard Stats */}
    <div className="row mb-4">
  <div className="col-md-4">
    <div className="card p-3 shadow-sm text-center">
      <h5>Jobs Posted</h5>
      <p>{jobs.length}</p>
    </div>
  </div>

  <div className="col-md-4">
    <div className="card p-3 shadow-sm text-center">
      <h5>Applications</h5>
      <p>{applications.length}</p>
    </div>
  </div>

  <div className="col-md-4">
    <div className="card p-3 shadow-sm text-center">
      <h5>Hired</h5>
      <p>{hiredJobs.length}</p>
    </div>
  </div>
</div>


      {/* Actions */}
      <div className="d-flex gap-2">
        <button
          className="btn btn-dark"
          onClick={() => navigate("/post-job")}
        >
          Post Job
        </button>

        <button
          className="btn btn-outline-dark"
          onClick={() => navigate("/my-jobs")}
        >
          My Jobs
        </button>
      </div>
    </DashboardLayout>
  );
};

export default ClientDashboard;
