import React from "react";
import { useNavigate } from "react-router-dom";

const HireSection = ({ profile }) => {
  const navigate = useNavigate();

  return (
    <div className="card p-3 mt-3 text-center">
      <h4>Hire {profile.name}</h4>

      <button
        className="btn btn-success m-2"
        onClick={() => navigate("/post-job")}
      >
        Hire Now
      </button>

      <button
        className="btn btn-outline-dark m-2"
        onClick={() => navigate("/messages")}
      >
        Message
      </button>
    </div>
  );
};

export default HireSection;
