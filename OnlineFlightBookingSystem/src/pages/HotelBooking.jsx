import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function HotelBooking() {
  const { hotelId } = useParams();
  const navigate = useNavigate();
  const userId = JSON.parse(localStorage.getItem("loggedInUser"))?.user_id;

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [rooms, setRooms] = useState(1);
  const [loading, setLoading] = useState(false);

  const bookHotel = async () => {
    if (!checkIn || !checkOut) {
      alert("Please select check-in and check-out dates");
      return;
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
      alert("Check-out date must be after check-in date");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:4000/api/hotels/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: userId,
          hotel_id: hotelId,
          check_in: checkIn,
          check_out: checkOut,
          rooms_booked: rooms,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Booking failed");
        setLoading(false);
        return;
      }

      navigate(`/hotel/ticket/${data.booking_id}`);
    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="container-fluid min-vh-100 d-flex align-items-center justify-content-center"
      style={{ background: "#f5f7fb" }}
    >
      <div
        className="card shadow-lg p-4"
        style={{
          width: "420px",
          borderRadius: "16px",
        }}
      >
        <h4 className="fw-bold text-center mb-1">
          🏨 Hotel Booking
        </h4>
        <p className="text-muted text-center mb-4">
          Enter your stay details
        </p>

        {/* CHECK-IN */}
        <div className="mb-3">
          <label className="form-label fw-semibold">
            Check-in Date
          </label>
          <input
            type="date"
            className="form-control"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
          />
        </div>

        {/* CHECK-OUT */}
        <div className="mb-3">
          <label className="form-label fw-semibold">
            Check-out Date
          </label>
          <input
            type="date"
            className="form-control"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
          />
        </div>

        {/* ROOMS */}
        <div className="mb-4">
          <label className="form-label fw-semibold">
            Number of Rooms
          </label>
          <input
            type="number"
            min="1"
            className="form-control"
            value={rooms}
            onChange={(e) => setRooms(e.target.value)}
          />
        </div>

        {/* ACTION */}
        <button
          className="btn btn-primary w-100 fw-bold"
          disabled={loading}
          onClick={bookHotel}
        >
          {loading ? "Booking..." : "Confirm Booking"}
        </button>

        <p className="text-center text-muted mt-3 mb-0">
          Secure payment • Instant confirmation
        </p>
      </div>
    </div>
  );
}

export default HotelBooking;
