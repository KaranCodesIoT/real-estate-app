import React from "react";
import jobs from "../../data/jobs";

const JobTimeline = ({ profile }) => {
  const professionalJobs = jobs.filter(
    (job) => job.professionalId === profile.id
  );

  return (
    <div className="card p-3 mt-3">
      <h4>Work Timeline</h4>

      {professionalJobs.length === 0 ? (
        <p>No completed jobs yet.</p>
      ) : (
        <ul>
          {professionalJobs.map((job) => (
            <li key={job.id}>
              {job.title} — {job.status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default JobTimeline;
