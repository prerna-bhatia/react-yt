const DashboardLayout = ({ children }) => {
  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      {/* SIDEBAR */}
      <div
        className="bg-dark text-white p-3"
        style={{ width: "220px" }}
      >
        <h4 className="mb-4">Admin Panel</h4>

        <button className="btn btn-dark w-100 mb-2">
          Users
        </button>

        <button className="btn btn-dark w-100">
          Add User
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-grow-1 p-4 bg-light">
        {children}
      </div>
    </div>
  );
};

export default DashboardLayout;
 