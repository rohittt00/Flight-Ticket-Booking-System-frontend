import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function BookingSummary() {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [summary, setSummary] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:4000/api/booking/summary/${bookingId}`)
      .then(res => res.json())
      .then(data => setSummary(data));
  }, [bookingId]);

  if (summary.length === 0) {
    return <div className="container my-5">Loading booking summary...</div>;
  }

  const flight = summary[0]; // common flight info
  const totalAmount = flight.price * summary.length;

  return (
    <div className="container my-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "600px" }}>
        <h4 className="fw-bold text-center mb-4">Booking Summary</h4>

        {/* PASSENGERS */}
        <h6 className="fw-bold">Passenger Details</h6>
        <table className="table table-bordered mb-4">
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
            </tr>
          </thead>
          <tbody>
            {summary.map((p, i) => (
              <tr key={i}>
                <td>{p.passenger_name}</td>
                <td>{p.age}</td>
                <td>{p.gender}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* FLIGHT DETAILS */}
        <h6 className="fw-bold">Travel Details</h6>
        <p><strong>Flight No:</strong> {flight.flight_number}</p>
        <p><strong>Source:</strong> {flight.source_city}</p>
        <p><strong>Destination:</strong> {flight.destination_city}</p>
        <p><strong>Travel Date:</strong> {flight.travel_date}</p>

        {/* AMOUNT */}
        <h5 className="fw-bold mt-3 text-end">
          Amount to Pay: <span className="text-success">₹{totalAmount}</span>
        </h5>

        <button
          className="btn btn-primary w-100 mt-3"
          onClick={() => navigate(`/payment/${bookingId}`)}
        >
          Proceed to Payment
        </button>
      </div>
    </div>
  );
}

export default BookingSummary;
