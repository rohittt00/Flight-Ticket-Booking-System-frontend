import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar";

function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    total_users: 0,
    total_flights: 0,
    total_bookings: 0,
  });

  const [recentBookings, setRecentBookings] = useState([]);

  useEffect(() => {
    document.title = "Admin Dashboard";
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const res = await fetch(
        "http://localhost:4000/api/admin/dashboard-stats"
      );
      const data = await res.json();

      setStats(data.stats);
      setRecentBookings(data.recentBookings);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f5f7fb",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* ================= SIDEBAR ================= */}
      <aside
        style={{
          width: "240px",
          background: "#fff",
          borderRight: "1px solid #e0e0e0",
          padding: "20px",
        }}
      >
        <div
          style={{
            fontSize: "22px",
            fontWeight: "bold",
            marginBottom: "30px",
            color: "#2c5364",
          }}
        >
          ✈️ ETERNAFLY
        </div>

        <ul style={{ listStyle: "none", padding: 0 }}>
          <li
            style={{ ...menuStyle, background: "#e6f0ff", color: "#2c7be5" }}
            onClick={() => navigate("/admin/dashboard")}
          >
            📊 Dashboard
          </li>

          <li style={menuStyle} onClick={() => navigate("/admin/add-flight")}>
            ➕ Add Flights
          </li>

          <li style={menuStyle} onClick={() => navigate("/admin/flights")}>
            ✈️ All Flights
          </li>

          <li style={menuStyle} onClick={() => navigate("/admin/bookings")}>
            📑 Booking History
          </li>

          <li style={menuStyle} onClick={() => navigate("/admin/hotel-bookings")}>
           🏨 Hotel Bookings
          </li>


          <li style={menuStyle} onClick={() => navigate("/")}>
            🏠 Home
          </li>



          
        </ul>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* ADMIN NAVBAR */}
        <AdminNavbar />

        {/* PAGE CONTENT */}
        <div style={{ padding: "25px" }}>
          <h2>Dashboard</h2>
          <p style={{ color: "#777", marginBottom: "25px" }}>
            A good dashboard to display your statistics
          </p>

          {/* ================= STATS CARDS ================= */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "20px",
            }}
          >
            <StatCard title="Total Flights" value={stats.total_flights} />
            <StatCard title="Total Bookings" value={stats.total_bookings} />
            <StatCard title="Users" value={stats.total_users} />
          </div>

          {/* ================= RECENT BOOKINGS ================= */}
          <div
            style={{
              marginTop: "30px",
              background: "#fff",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 5px 20px rgba(0,0,0,0.05)",
            }}
          >
            <h3 style={{ marginBottom: "15px" }}>Recent Bookings</h3>

            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
              }}
            >
              <thead>
                <tr>
                  <th align="left">ID</th>
                  <th align="left">User</th>
                  <th align="left">Flight</th>
                  <th align="left">Status</th>
                </tr>
              </thead>

              <tbody>
                {recentBookings.map((b) => (
                  <tr key={b.booking_id}>
                    <td>{b.booking_id}</td>
                    <td>{b.user_name}</td>
                    <td>{b.flight_number}</td>
                    <td
                      style={{
                        fontWeight: "bold",
                        color:
                          b.status === "CONFIRMED"
                            ? "green"
                            : b.status === "PENDING"
                            ? "orange"
                            : "red",
                      }}
                    >
                      {b.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {recentBookings.length === 0 && (
              <p style={{ marginTop: "10px" }}>No bookings yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= COMPONENTS ================= */

function StatCard({ title, value }) {
  return (
    <div
      style={{
        background: "linear-gradient(135deg,#36d1dc,#5b86e5)",
        color: "#fff",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
      }}
    >
      <p>{title}</p>
      <h3>{value}</h3>
    </div>
  );
}

const menuStyle = {
  padding: "12px 10px",
  cursor: "pointer",
  color: "#555",
  borderRadius: "6px",
  marginBottom: "6px",
};

export default AdminDashboard;
