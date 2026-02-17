import { useNavigate } from "react-router-dom";
import "./ServicesGrid.css";

const services = [
  { name: "Contractors", icon: "bi-building", category: "contractors" },
  { name: "Labor Services", icon: "bi-people", category: "labor" },
  { name: "Architecture", icon: "bi-house", category: "architecture" },
  { name: "Builders", icon: "bi-hammer", category: "builders" },
];

const ServicesGrid = () => {
  const navigate = useNavigate();

  return (
    <section className="services-section py-5">
      <h2 className="text-center section-title mb-4">Our Services</h2>

      <div className="slider-wrapper">
        <div className="slider-track">
          {[...services, ...services].map((service, index) => (
            <div
              className="service-card"
              key={index}
              onClick={() =>
                navigate(`/professionals?category=${service.category}`)
              }
            >
              <i className={`bi ${service.icon} service-icon`}></i>
              <h5 className="mt-3">{service.name}</h5>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
