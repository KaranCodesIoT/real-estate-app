const ProfessionalForm = () => {
  return (
    <>
      <h3 className="mb-3">Professional Registration</h3>

      <input className="form-control mb-2" placeholder="Full Name" />
      <input className="form-control mb-2" placeholder="Email" />
      <input className="form-control mb-2" placeholder="Phone" />
      <input className="form-control mb-2" placeholder="Location" />
      <input className="form-control mb-2" placeholder="Experience (years)" />

      <select className="form-control mb-2">
        <option>Select Profession</option>
        <option>Builder</option>
        <option>Contractor</option>
        <option>Architect</option>
        <option>Labour</option>
      </select>

      <input
        className="form-control mb-3"
        placeholder="Skills (comma separated)"
      />

      <button className="btn btn-warning w-100">Register</button>
    </>
  );
};

export default ProfessionalForm;
