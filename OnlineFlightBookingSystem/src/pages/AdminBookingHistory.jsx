import { useEffect, useState } from "react";
import AdminNavbar from "../components/AdminNavbar";

function AdminBookingHistory() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    const res = await fetch("http://localhost:4000/api/admin/bookings");
    const data = await res.json();
    setBookings(data);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f5f7fb" }}>
      <AdminNavbar />

      <div style={{ padding: "30px", maxWidth: "1100px", margin: "auto" }}>
        <h2>📑 Booking History</h2>
        <p style={{ color: "#777", marginBottom: "20px" }}>
          User wise flight bookings
        </p>

        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "14px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left" }}>
                <th>Booking ID</th>
                <th>User Name</th>
                <th>Flight</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((b) => (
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
                  <td>
                    {new Date(b.booking_date).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {bookings.length === 0 && (
            <p style={{ textAlign: "center", marginTop: "15px" }}>
              No booking history found
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminBookingHistory;
