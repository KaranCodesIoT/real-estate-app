const DashboardLayout = ({ children }) => {
  return (
    <div className="d-flex">
      <div className="bg-dark text-white p-3" style={{ width: "220px", minHeight: "100vh" }}>
        <h5>Dashboard</h5>
        <p>Profile</p>
        <p>Messages</p>
        <p>Settings</p>
      </div>

      <div className="flex-grow-1 p-4">
        {children}
      </div>
    </div>
  );
};

export default DashboardLayout;
