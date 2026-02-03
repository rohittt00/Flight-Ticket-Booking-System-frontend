import { useEffect, useState } from "react";

function HotelBookingHistory() {
  const userId = JSON.parse(
    localStorage.getItem("loggedInUser")
  )?.user_id;

  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetch(
      `http://localhost:4000/api/hotels/my-bookings/${userId}`
    )
      .then(res => res.json())
      .then(setBookings);
  }, [userId]);

  const cancelBooking = async (bookingId) => {
    if (!window.confirm("Cancel this hotel booking?")) return;

    await fetch(
      `http://localhost:4000/api/hotels/cancel/${bookingId}`,
      { method: "PUT" }
    );

    // refresh list locally
    setBookings(prev =>
      prev.map(b =>
        b.booking_id === bookingId
          ? { ...b, status: "CANCELLED" }
          : b
      )
    );
  };

  if (bookings.length === 0) {
    return (
      <div className="container my-5 text-center">
        No hotel bookings found
      </div>
    );
  }

  return (
    <div className="container my-5">
      <h3 className="fw-bold mb-4">
        🏨 My Hotel Bookings
      </h3>

      {bookings.map(b => {
        const total =
          b.rooms_booked * b.price_per_night;

        return (
          <div
            key={b.booking_id}
            className="card mb-3 shadow-sm overflow-hidden"
          >
            <div className="row g-0">

              {/* HOTEL IMAGE */}
              <div className="col-md-4">
                <img
                  src={
                    b.hotel_image
                      ? `http://localhost:4000${b.hotel_image}`
                      : "https://via.placeholder.com/300x200?text=Hotel"
                  }
                  alt={b.hotel_name}
                  className="img-fluid h-100"
                  style={{ objectFit: "cover" }}
                />
              </div>

              {/* HOTEL DETAILS */}
              <div className="col-md-8">
                <div className="card-body">
                  <h5 className="fw-bold">
                    {b.hotel_name} ({b.city})
                  </h5>

                  <p className="mb-1">
                    Stay:{" "}
                    {new Date(
                      b.check_in
                    ).toLocaleDateString()}
                    {" → "}
                    {new Date(
                      b.check_out
                    ).toLocaleDateString()}
                  </p>

                  <p className="mb-1">
                    Rooms: {b.rooms_booked}
                  </p>

                  <p className="fw-bold">
                    Total: ₹{total}
                  </p>

                  <div className="d-flex justify-content-between align-items-center mt-2">
                    <span
                      className={
                        b.status === "CANCELLED"
                          ? "text-danger fw-bold"
                          : "text-success fw-bold"
                      }
                    >
                      {b.status}
                    </span>

                    {b.status !== "CANCELLED" && (
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() =>
                          cancelBooking(b.booking_id)
                        }
                      >
                        Cancel Booking
                      </button>
                    )}
                  </div>
                </div>
              </div>

            </div>
          </div>
        );
      })}
    </div>
  );
}

export default HotelBookingHistory;
