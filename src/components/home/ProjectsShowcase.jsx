import "./ProjectsShowcase.css";

const projects = [
  {
    title: "Modern House Construction",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
  },
  {
    title: "Luxury Villa Design",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d",
  },
  {
    title: "Commercial Building",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
  },
  {
    title: "Interior Workspace",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7",
  },
];

const ProjectsShowcase = () => {
  return (
    <section className="projects-section">
      <div className="container">
        <h2 className="text-center mb-5">Our Projects</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <img src={project.image} alt="project" />
              <div className="project-overlay">
                <h5>{project.title}</h5>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsShowcase;
