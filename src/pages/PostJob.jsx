import { useState, useContext } from "react";
import { JobsContext } from "../context/JobsContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import extractSkills from "../utils/extractSkills";

const PostJob = () => {
  const { addJob } = useContext(JobsContext);
  const navigate = useNavigate();

  const [loadingDesc, setLoadingDesc] = useState(false);
  // const [loadingBudget, setLoadingBudget] = useState(false);
  // const [loadingTitle, setLoadingTitle] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [loadingAnalysis, setLoadingAnalysis] = useState(false);
  const [timelineAI, setTimelineAI] = useState("");
  const [loadingTimeline, setLoadingTimeline] = useState(false);

  const generateTimeline = async () => {
    if (!job.title && !job.description) {
      alert("Enter project details first");
      return;
    }

    try {
      setLoadingTimeline(true);

      const res = await axios.post("http://localhost:5000/ai/generate-job", {
        title: "Construction Timeline",
        category: job.category,
        location: job.location,
        budget: job.budget,
        description: `
Create a construction project timeline.

Project: ${job.title}
Location: ${job.location}
Details: ${job.description}

Return phases with estimated duration.
`,
      });

      setTimelineAI(res.data.result);
    } catch (err) {
      console.log(err);
    } finally {
      setLoadingTimeline(false);
    }
  };

  const analyzeJobWithAI = async () => {
    if (!job.description) {
      alert("Enter job description first");
      return;
    }

    try {
      setLoadingAnalysis(true);

      const res = await axios.post("http://localhost:5000/ai/generate-job", {
        title: "Job Analysis",
        category: job.category,
        location: job.location,
        budget: job.budget,
        description: `
Extract structured information from this construction job description.

Return ONLY in this format:

Skills:
Timeline:
Materials:
Project Type:

Description:
${job.description}
`,
      });

      setAiAnalysis(res.data.result);
    } catch (err) {
      console.log(err);
    } finally {
      setLoadingAnalysis(false);
    }
  };

  const [job, setJob] = useState({
    title: "",
    category: "",
    location: "",
    budget: "",
    description: "",
  });

  // AI DESCRIPTION
  const generateWithAI = async () => {
    if (!job.title || !job.category) {
      alert("Please enter title and category first");
      return;
    }
    try {
      setLoadingDesc(true);

      const res = await axios.post("http://localhost:5000/ai/generate-job", {
        title: job.title,
        category: job.category,
        location: job.location,
        budget: job.budget,
        description: job.description || "No extra details provided",
      });

      setJob({ ...job, description: res.data.result });
    } catch (err) {
      console.log("AI error:", err);
      alert("AI generation failed");
    } finally {
      setLoadingDesc(false);
    }
  };

  // AI BUDGET ESTIMATOR
  //   const estimateBudget = async () => {
  //     try {
  //       setLoadingBudget(true);

  //       const res = await axios.post("http://localhost:5000/ai/generate-job", {
  //         title: "Budget Estimation",
  //         category: job.category,
  //         location: job.location,
  //         budget: "",
  //         description: `Estimate a realistic construction budget for:
  // ${job.title}
  // Location: ${job.location}
  // Details: ${job.description}`,
  //       });

  //       setJob({ ...job, budget: res.data.result });
  //     } catch (err) {
  //       console.log(err);
  //     } finally {
  //       setLoadingBudget(false);
  //     }
  //   };

  // AI TITLE GENERATOR
  // const generateTitle = async () => {
  //   try {
  //     setLoadingTitle(true);

  //     const res = await axios.post("http://localhost:5000/ai/generate-job", {
  //       title: "Generate Job Title",
  //       category: job.category,
  //       location: job.location,
  //       budget: "",
  //       description: job.description,
  //     });

  //     setJob({ ...job, title: res.data.result.split("\n")[0] });
  //   } catch (err) {
  //     console.log(err);
  //   } finally {
  //     setLoadingTitle(false);
  //   }
  // };

  const handleSubmit = (e) => {
    e.preventDefault();

    const skills = extractSkills(
      job.description + " " + job.title + " " + job.category,
    );

    const jobWithSkills = {
      ...job,
      skills,
    };

    addJob(jobWithSkills);
    navigate("/suggestions");
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Post a Job</h2>

      <div className="card p-4 shadow-sm">
        <form onSubmit={handleSubmit}>
          {/* Job Title */}
          <textarea
            className="form-control mb-2"
            placeholder="Job Title"
            rows="2"
            value={job.title}
            onChange={(e) => setJob({ ...job, title: e.target.value })}
          />
          {/* 
          <button
            type="button"
            className="btn btn-outline-secondary mb-3"
            onClick={generateTitle}
            disabled={!job.category || loadingTitle}
          >
            {loadingTitle ? "Generating..." : "Generate Title with AI"}
          </button> */}

          {/* Category */}
          <select
            className="form-control mb-3"
            value={job.category}
            onChange={(e) => setJob({ ...job, category: e.target.value })}
          >
            <option value="">Select Category</option>
            <option>Contractor</option>
            <option>Architect</option>
            <option>Labor</option>
          </select>

          {/* Location */}
          <input
            className="form-control mb-3"
            placeholder="Location"
            value={job.location}
            onChange={(e) => setJob({ ...job, location: e.target.value })}
          />

          {/* Budget */}
          <textarea
            className="form-control mb-2"
            placeholder="Budget (example: 5 lakh or 50,000)"
            rows="2"
            value={job.budget}
            onChange={(e) => setJob({ ...job, budget: e.target.value })}
          />

          {/* <button
            type="button"
            className="btn btn-outline-secondary mb-3"
            onClick={estimateBudget}
            disabled={!job.title || loadingBudget}
          >
            {loadingBudget ? "Estimating..." : "Estimate Budget with AI"}
          </button> */}

          {/* Description */}
          <textarea
            className="form-control mb-2"
            placeholder="Describe the construction work"
            rows="4"
            value={job.description}
            onChange={(e) => setJob({ ...job, description: e.target.value })}
          />

          <button
            type="button"
            className="btn btn-outline-success mb-3"
            onClick={generateTimeline}
          >
            {loadingTimeline ? "Generating..." : "Generate Project Timeline"}
          </button>
          {timelineAI && (
            <div className="alert alert-success">
              <strong>AI Project Timeline</strong>
              <pre style={{ whiteSpace: "pre-wrap" }}>{timelineAI}</pre>
            </div>
          )}

          <button
            type="button"
            className="btn btn-outline-primary mb-3"
            onClick={analyzeJobWithAI}
            disabled={loadingAnalysis}
          >
            {loadingAnalysis ? "Analyzing..." : "Analyze Job with AI"}
          </button>
          {aiAnalysis && (
            <div className="alert alert-light">
              <strong>AI Job Analysis</strong>
              <pre style={{ whiteSpace: "pre-wrap" }}>{aiAnalysis}</pre>
            </div>
          )}

          <button
            type="button"
            className="btn btn-warning mb-3"
            onClick={generateWithAI}
            disabled={loadingDesc || !job.title || !job.category}
          >
            {loadingDesc ? "Generating..." : "Generate Description with AI"}
          </button>

          <button className="btn btn-dark w-100">Post Job</button>
        </form>
      </div>
    </div>
  );
};

export default PostJob;
