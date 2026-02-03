import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function Ticket() {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [ticketData, setTicketData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:4000/api/ticket/${bookingId}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Ticket API failed");
        }
        return res.json();
      })
      .then((data) => {
        // 🔥 ALWAYS convert to array
        if (Array.isArray(data)) {
          setTicketData(data);
        } else if (data) {
          setTicketData([data]);
        } else {
          setTicketData([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Ticket fetch error:", err);
        setError("Failed to load ticket");
        setLoading(false);
      });
  }, [bookingId]);

  const handlePrint = () => {
    window.print();
    setTimeout(() => {
      navigate("/", { replace: true });
    }, 500);
  };

  // ⏳ LOADING
  if (loading) {
    return (
      <div className="container my-5 text-center">
        Loading Ticket...
      </div>
    );
  }

  // ❌ ERROR
  if (error) {
    return (
      <div className="container my-5 text-center text-danger">
        {error}
      </div>
    );
  }

  // ❌ NO DATA
  if (ticketData.length === 0) {
    return (
      <div className="container my-5 text-center">
        Ticket not found
      </div>
    );
  }

  // ✅ SAFE ACCESS
  const flight = ticketData[0];

  const travelDate = flight.departure_time
    ? new Date(flight.departure_time).toLocaleDateString()
    : "-";

  const departureTime = flight.departure_time
    ? new Date(flight.departure_time).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "-";

  const totalAmount = flight.price || flight.amount || 0;
  const paymentMethod = flight.payment_method || "CARD";

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center no-print-bg">
      <div id="print-ticket">
        <div
          className="card shadow-lg"
          style={{ width: "720px", borderRadius: "14px", overflow: "hidden" }}
        >
          {/* HEADER */}
          <div className="bg-primary text-white p-3 d-flex justify-content-between">
            <h5 className="fw-bold mb-0">✈️ ETERNALFLY</h5>
            <span className="small">E-Ticket</span>
          </div>

          {/* ROUTE */}
          <div className="p-4 text-center border-bottom">
            <h3 className="fw-bold">
              {flight.source_city} ({flight.source_code})
              {" ✈ "}
              {flight.destination_city} ({flight.destination_code})
            </h3>
            <p className="text-muted mb-0">Boarding Pass</p>
          </div>

          {/* DETAILS */}
          <div className="p-4">
            {ticketData.map((p, index) => (
              <div key={index} className="row mb-3">
                <div className="col-md-4">
                  <strong>Passenger</strong>
                  <p className="mb-0">
                    {p.passenger_name} ({p.gender}, {p.age})
                  </p>
                </div>

                <div className="col-md-4">
                  <strong>Flight No</strong>
                  <p className="mb-0">{p.flight_number}</p>
                </div>

                <div className="col-md-4">
                  <strong>Booking ID</strong>
                  <p className="mb-0">#{bookingId}</p>
                </div>
              </div>
            ))}

            {/* TRAVEL INFO */}
            <div className="row mb-3">
              <div className="col-md-4">
                <strong>Travel Date</strong>
                <p className="mb-0">{travelDate}</p>
              </div>

              <div className="col-md-4">
                <strong>Departure</strong>
                <p className="mb-0">{departureTime}</p>
              </div>

              <div className="col-md-4">
                <strong>Payment</strong>
                <p className="mb-0">{paymentMethod}</p>
              </div>
            </div>

            {/* AMOUNT */}
            <div className="row align-items-center">
              <div className="col-md-6">
                <strong>Amount Paid</strong>
                <p className="text-success fw-bold mb-0">
                  ₹{totalAmount}
                </p>
              </div>

              <div className="col-md-6 text-end">
                <div
                  style={{
                    height: "50px",
                    background:
                      "repeating-linear-gradient(90deg, #000, #000 6px, transparent 6px, transparent 10px)",
                  }}
                />
              </div>
            </div>
          </div>

          {/* ACTION */}
          <div className="bg-light p-3 d-flex justify-content-end">
            <button
              className="btn btn-outline-primary no-print"
              onClick={handlePrint}
            >
              Print Ticket
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Ticket;
