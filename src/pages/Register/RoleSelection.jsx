const RoleSelection = ({ onSelect }) => {
  return (
    <>
      <h2 className="text-center mb-4">Join the Platform</h2>

      <div className="d-grid gap-3">
        <button
          className="btn btn-dark register-btn"
          onClick={() => onSelect("client")}
        >
          Join as Client
        </button>

        <button
          className="btn btn-warning register-btn"
          onClick={() => onSelect("professional")}
        >
          Join as Professional
        </button>
      </div>
    </>
  );
};

export default RoleSelection;
