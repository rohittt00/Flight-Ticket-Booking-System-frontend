import { useNavigate } from "react-router-dom";

function AdminNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("admin");
    navigate("/admin/login");
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark px-4"
      style={{
        backgroundColor: "rgba(0, 32, 63, 0.85)",
        backdropFilter: "blur(4px)",
      }}
    >
      {/* LEFT */}
      <span
        className="navbar-brand fw-bold text-warning"
        style={{ cursor: "pointer" }}
        onClick={() => navigate("/admin/dashboard")}
      >
        🛠️ ADMIN PANEL
      </span>

      {/* RIGHT */}
      <div className="ms-auto d-flex align-items-center gap-3">
        <button
          className="btn btn-outline-light btn-sm"
          onClick={() => navigate("/admin/dashboard")}
        >
          Dashboard
        </button>

        {/* ✅ CONTACT REQUESTS */}
        <button
          className="btn btn-outline-warning btn-sm"
          onClick={() => navigate("/admin/contact")}
        >
          Contact Requests
        </button>

        <button
          className="btn btn-outline-danger btn-sm"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default AdminNavbar;
