import { useEffect, useState } from "react";
import AdminNavbar from "../components/AdminNavbar";

function AdminHotelBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/api/admin/hotel-bookings")
      .then(res => res.json())
      .then(setBookings);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <AdminNavbar />

      <div style={{ padding: "30px", maxWidth: "1200px", margin: "auto" }}>
        <h2>🏨 Hotel Booking Dashboard</h2>
        <p className="text-muted mb-4">
          All hotel bookings made by users
        </p>

        <div className="card shadow-sm p-3">
          <table className="table table-bordered align-middle">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>User</th>
                <th>Hotel</th>
                <th>City</th>
                <th>Check-In</th>
                <th>Check-Out</th>
                <th>Rooms</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map(b => {
                const total =
                  b.rooms_booked * b.price_per_night;

                return (
                  <tr key={b.booking_id}>
                    <td>{b.booking_id}</td>
                    <td>{b.user_name}</td>
                    <td>{b.hotel_name}</td>
                    <td>{b.city}</td>
                    <td>
                      {new Date(b.check_in).toLocaleDateString()}
                    </td>
                    <td>
                      {new Date(b.check_out).toLocaleDateString()}
                    </td>
                    <td>{b.rooms_booked}</td>
                    <td>₹{total}</td>
                    <td>
                      <span
                        className={
                          b.status === "CANCELLED"
                            ? "badge bg-danger"
                            : "badge bg-success"
                        }
                      >
                        {b.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {bookings.length === 0 && (
            <p className="text-center mt-3">
              No hotel bookings found
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminHotelBookings;
