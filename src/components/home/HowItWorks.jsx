import "./HowItWorks.css";

const steps = [
  {
    title: "Post Your Requirement",
    desc: "Tell us what you need — construction, design, or labor work.",
    icon: "bi-file-earmark-text",
  },
  {
    title: "Get Skilled Professionals",
    desc: "Browse and connect with verified professionals.",
    icon: "bi-person-check",
  },
  {
    title: "Start Your Project",
    desc: "Hire, chat, and manage your work easily.",
    icon: "bi-hammer",
  },
];

const HowItWorks = () => {
  return (
    <section className="how-section py-5">
      <div className="container text-center">
        <h2 className="mb-5">How It Works</h2>

        <div className="row">
          {steps.map((step, index) => (
            <div className="col-md-4" key={index}>
              <div className="how-card p-4">
                <i className={`bi ${step.icon} how-icon`}></i>
                <h5 className="mt-3">{step.title}</h5>
                <p className="text-muted">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
