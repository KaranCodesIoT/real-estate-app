import { useNavigate } from "react-router-dom";
import "./CTA.css";

const CTA = () => {
  const navigate = useNavigate();

  return (
    <section className="cta-section text-center">
      <div className="container">
        <h2>Start Your Construction Project Today</h2>
        <p>Find trusted professionals or join as a service provider.</p>

        <button
          className="btn btn-warning m-2"
          onClick={() => navigate("/post-job")}
        >
          Post a Job
        </button>

        <button
          className="btn btn-outline-light m-2"
          onClick={() => navigate("/register")}
        >
          Join Platform
        </button>
      </div>
    </section>
  );
};

export default CTA;
