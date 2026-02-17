import ProfessionalsData from "../../data/ProfessionalsData";
import { useNavigate, useSearchParams } from "react-router-dom";
import "./Professionals.css";

const Professionals = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const category = searchParams.get("category");

  const filteredProfessionals = category
    ? ProfessionalsData.filter((p) => p.category === category)
    : ProfessionalsData;

  return (
    <div className="professionals-page container mt-4">
      <h2 className="mb-4">Find Professionals</h2>

      <div className="row">
        {filteredProfessionals.map((pro) => (
          <div className="col-md-4 mb-4" key={pro.id}>
            <div
              className="card professional-card p-3"
              onClick={() => navigate(`/profile/${pro.id}`)}
            >
              <div className="text-center">
                <img
                  src={pro.image}
                  alt="profile"
                  className="profile-avatar"
                />
              </div>

              <div className="text-center mt-3">
                <h5>{pro.name}</h5>
                <p className="role-text">{pro.role}</p>
                <p className="rating-text">⭐ {pro.rating}</p>
                <p className="location-text">{pro.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Professionals;
