import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function HotelTicket() {
  const { bookingId } = useParams();
  const [ticket, setTicket] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:4000/api/hotels/ticket/${bookingId}`)
      .then((res) => res.json())
      .then(setTicket);
  }, [bookingId]);

  if (!ticket) {
    return (
      <div className="container my-5 text-center">
        Loading Hotel Ticket...
      </div>
    );
  }

  const totalAmount =
    ticket.rooms_booked * ticket.price_per_night;

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div
        className="card shadow-lg"
        style={{
          width: "520px",
          borderRadius: "16px",
          overflow: "hidden",
        }}
      >
        {/* HEADER */}
        <div className="bg-primary text-white p-3 text-center">
          <h5 className="fw-bold mb-0">🏨 Hotel Booking</h5>
          <small>Booking Confirmation</small>
        </div>

        {/* HOTEL INFO */}
        <div className="p-4 border-bottom">
          <h4 className="fw-bold mb-1">
            {ticket.hotel_name}
          </h4>
          <p className="text-muted mb-0">
            {ticket.city}
          </p>
        </div>

        {/* DETAILS */}
        <div className="p-4">
          <div className="row mb-3">
            <div className="col-6">
              <strong>Check-In</strong>
              <p className="mb-0">
                {new Date(ticket.check_in).toLocaleDateString()}
              </p>
            </div>
            <div className="col-6">
              <strong>Check-Out</strong>
              <p className="mb-0">
                {new Date(ticket.check_out).toLocaleDateString()}
              </p>
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-6">
              <strong>Rooms Booked</strong>
              <p className="mb-0">{ticket.rooms_booked}</p>
            </div>
            <div className="col-6">
              <strong>Price / Night</strong>
              <p className="mb-0">
                ₹{ticket.price_per_night}
              </p>
            </div>
          </div>

          <hr />

          <div className="d-flex justify-content-between align-items-center">
            <strong>Total Amount</strong>
            <h5 className="text-success fw-bold mb-0">
              ₹{totalAmount}
            </h5>
          </div>
        </div>

        {/* FOOTER */}
        <div className="bg-light p-3 text-center">
          <small className="text-muted">
            Thank you for booking with ETERNAFLY
          </small>
        </div>
      </div>
    </div>
  );
}

export default HotelTicket;
