import { useEffect, useState } from "react";
import { Link, useNavigate ,useSearchParams} from "react-router-dom";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const selectedSeat = searchParams.get("seat");


  // ✅ Logged-in user id
  const userId = Number(localStorage.getItem("user_id"));

  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }

    fetch(`http://localhost:4000/api/booking/history/${userId}`)
      .then(res => {
        if (!res.ok) {
          throw new Error("Failed to fetch bookings");
        }
        return res.json();
      })
      .then(data => {
        console.log("My bookings:", data);
        setBookings(data);
      })
      .catch(err => {
        console.error("Booking fetch error:", err);
      });
  }, [userId, navigate]);

  return (
    <div className="container my-5">
      <h3 className="fw-bold mb-4">My Booked Flights</h3>

      {bookings.length === 0 ? (
        <div className="alert alert-info">
          No bookings found
        </div>
      ) : (
        bookings.map(b => (
          <div key={b.booking_id} className="card shadow-sm p-3 mb-3">
            <div className="row align-items-center">
              <div className="col-md-8">
                <h6 className="fw-bold mb-1">
                  ✈️ Flight Number: {b.flight_number}
                </h6>

                <p className="mb-1 text-muted">
                  Departure: {new Date(b.departure_time).toLocaleString()}
                </p>

                <p className="mb-1 text-muted">
                  Arrival: {new Date(b.arrival_time).toLocaleString()}
                </p>

                <p className="mb-1 text-muted">
                  Booking Date:{" "}
                  {b.booking_date
                    ? new Date(b.booking_date).toLocaleString()
                    : "N/A"}
                </p>

                <p className="mb-1 text-success fw-bold">
                  Price: ₹{b.price}
                </p>

                <p className="mb-0 fw-bold text-primary">
                  Status: {b.status}
                </p>
                    {selectedSeat && (
  <p className="fw-bold text-success">
    Selected Seat: {selectedSeat}
  </p>
)}


              </div>

              <div className="col-md-4 text-end">
                <Link
                  to={`/ticket/${b.booking_id}`}
                  className="btn btn-primary btn-sm"
                >
                  View Ticket
                </Link>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default MyBookings;
