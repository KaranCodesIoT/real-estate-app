import "./Stats.css";

const Stats = () => {
  const stats = [
    { value: "500+", label: "Professionals" },
    { value: "120+", label: "Projects Completed" },
    { value: "98%", label: "Client Satisfaction" },
    { value: "25+", label: "Cities Covered" },
  ];

  return (
    <section className="stats-section">
      <div className="container">
        <div className="row text-center">
          {stats.map((stat, index) => (
            <div className="col-md-3" key={index}>
              <h2>{stat.value}</h2>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
