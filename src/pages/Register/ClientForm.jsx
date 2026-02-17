const ClientForm = () => {
  return (
    <>
      <h3 className="mb-3">Client Registration</h3>

      <input className="form-control mb-2" placeholder="Full Name" />
      <input className="form-control mb-2" placeholder="Email" />
      <input className="form-control mb-2" placeholder="Phone" />
      <input
        className="form-control mb-2"
        placeholder="City"
      />
      <input
        type="password"
        className="form-control mb-3"
        placeholder="Password"
      />

      <button className="btn btn-dark w-100">Register</button>
    </>
  );
};

export default ClientForm;
