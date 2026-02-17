import { createContext, useState } from "react";

export const JobsContext = createContext();

export const JobsProvider = ({ children }) => {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [latestJob, setLatestJob] = useState(null);
  const [invitations, setInvitations] = useState([]);


const inviteProfessional = (invite) => {
  setInvitations((prev) => [...prev, invite]);
};

  // Add new job
  const addJob = (job) => {
  const newJob = {
    ...job,
    id: Date.now(),
    status: "open",
  };

  setJobs((prev) => [...prev, newJob]);
  setLatestJob(newJob);
};

  // Apply to job
  const applyToJob = (application) => {
    setApplications((prev) => [...prev, application]);
  };

  // Hire professional
  const hireProfessional = (jobId) => {
    setJobs((prev) =>
      prev.map((job) =>
        job.id === jobId ? { ...job, status: "hired" } : job
      )
    );
  };

  return (
    <JobsContext.Provider
   value={{
  jobs,
  addJob,
  applications,
  applyToJob,
  hireProfessional,
  latestJob,
  invitations,
  inviteProfessional,
}}


    >
      {children}
    </JobsContext.Provider>
  );
};
