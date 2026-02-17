import React, { useState, useEffect } from "react";
import "./PortfolioGallery.css";

const PortfolioGallery = ({ profile }) => {
  const storageKey = `portfolio_${profile?.id}`;

  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    images: [],
  });

  // LOAD FROM LOCALSTORAGE
  useEffect(() => {
    if (!profile) return;

    const saved = localStorage.getItem(storageKey);

    if (saved) {
      setProjects(JSON.parse(saved));
    } else if (profile.portfolio) {
      setProjects(profile.portfolio);
    }
  }, [profile]);

  // SAVE TO LOCALSTORAGE
  useEffect(() => {
    if (!profile) return;
    localStorage.setItem(storageKey, JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    if (profile?.portfolio) {
      setProjects(profile.portfolio);
    }
  }, [profile]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const previews = files.map((file) => URL.createObjectURL(file));
    setFormData({ ...formData, images: previews });
  };

  const handleAddProject = () => {
    setProjects([...projects, formData]);
    setFormData({ title: "", description: "", images: [] });
    setShowForm(false);
  };

  const deleteProject = (index) => {
    setProjects(projects.filter((_, i) => i !== index));
  };

  if (!profile) return null;

  return (
    <div className="portfolio-gallery mt-4">
      <h2>Portfolio</h2>

      {/* ADD PROJECT BUTTON */}
      <button
        className="btn btn-dark mb-3"
        onClick={() => setShowForm(!showForm)}
      >
        Add Project
      </button>

      {showForm && (
        <div className="card p-3 mb-3">
          <input
            className="form-control mb-2"
            placeholder="Project Title"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
          />

          <textarea
            className="form-control mb-2"
            placeholder="Description"
            value={formData.description}
            onChange={(e) =>
              setFormData({
                ...formData,
                description: e.target.value,
              })
            }
          />

          <input type="file" multiple onChange={handleImageUpload} />

          <button className="btn btn-success mt-2" onClick={handleAddProject}>
            Save Project
          </button>
        </div>
      )}

      <div className="portfolio-grid">
        {projects.map((project, index) => (
          <div className="portfolio-card" key={index}>
            <img
              src={project.images?.[0] || project.image}
              alt="project"
              onClick={() => {
                setSelectedProject(project);
                setCurrentImageIndex(0);
              }}
              style={{ cursor: "pointer" }}
            />

            <div className="portfolio-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <button
                className="btn btn-sm btn-danger"
                onClick={() => deleteProject(index)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selectedProject && (
        <div
          className="portfolio-modal"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="portfolio-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={
                selectedProject.images?.[currentImageIndex] ||
                selectedProject.image
              }
              alt="preview"
            />

            {selectedProject.images?.length > 1 && (
              <div className="mt-2">
                <button
                  className="btn btn-outline-dark me-2"
                  onClick={() =>
                    setCurrentImageIndex(
                      (currentImageIndex - 1 + selectedProject.images.length) %
                        selectedProject.images.length,
                    )
                  }
                >
                  Prev
                </button>

                <button
                  className="btn btn-outline-dark"
                  onClick={() =>
                    setCurrentImageIndex(
                      (currentImageIndex + 1) % selectedProject.images.length,
                    )
                  }
                >
                  Next
                </button>
              </div>
            )}

            <button
              className="btn btn-dark mt-3"
              onClick={() => setSelectedProject(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PortfolioGallery;
