import professionals from "../../data/ProfessionalsData";
import { useNavigate } from "react-router-dom";

const FeaturedProfessionals = () => {
  const navigate = useNavigate();

  return (
    <section className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Featured Professionals</h2>
        <button
          className="btn btn-outline-dark"
          onClick={() => navigate("/professionals")}
        >
          View All
        </button>
      </div>

      <div className="row">
        {professionals.slice(0, 3).map((pro) => (
          <div className="col-md-4 mb-4" key={pro.id}>
            <div
              className="card p-3 shadow-sm"
              style={{ cursor: "pointer" }}
              onClick={() => navigate(`/profile/${pro.id}`)}
            >
              <div className="text-center">
                <img
                  src={pro.image}
                  alt="profile"
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                />
              </div>

              <div className="text-center mt-3">
                <h5>{pro.name}</h5>
                <p className="text-muted">{pro.role}</p>
                <p>⭐ {pro.rating}</p>
                <p>{pro.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProfessionals;
