import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function SeatSelection() {
  const { scheduleId } = useParams();
  const navigate = useNavigate();

  const [seats, setSeats] = useState([]);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [loading, setLoading] = useState(true);

  const [summary, setSummary] = useState({
    total: 0,
    booked: 0,
    available: 0
  });

  // 🔥 FETCH SEATS FROM DATABASE
  useEffect(() => {
    fetch(`http://localhost:4000/api/seats/${scheduleId}`)
      .then(res => res.json())
      .then(data => {
        setSeats(data.seats || []);
        setSummary({
          total: data.totalSeats || 0,
          booked: data.bookedSeats || 0,
          available: data.availableSeats || 0
        });
        setLoading(false);
      })
      .catch(err => {
        console.error("SEAT FETCH ERROR:", err);
        setLoading(false);
      });
  }, [scheduleId]);

  if (loading) {
    return (
      <div className="container my-5 text-center">
        Loading seats...
      </div>
    );
  }

  return (
    <div className="container my-5">
      <h3 className="fw-bold mb-2">💺 Select Your Seat</h3>

      {/* SUMMARY */}
      <div className="d-flex justify-content-center gap-4 mb-3">
        <span>Total: {summary.total}</span>
        <span className="text-danger">Booked: {summary.booked}</span>
        <span className="text-success">
          Available: {summary.available}
        </span>
      </div>

      <p className="text-muted text-center">
        Click on an available seat to select
      </p>

      {/* SEAT GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 70px)",
          gap: "15px",
          justifyContent: "center",
          margin: "30px 0"
        }}
      >
        {seats.map(seat => {
          const isBooked = seat.status === "BOOKED";
          const isSelected = selectedSeat === seat.seat_number;

          return (
            <div
              key={seat.seat_number}
              onClick={() =>
                !isBooked && setSelectedSeat(seat.seat_number)
              }
              style={{
                width: "70px",
                height: "70px",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
                cursor: isBooked ? "not-allowed" : "pointer",
                background: isBooked
                  ? "#adb5bd"       // BOOKED
                  : isSelected
                  ? "#0d6efd"       // SELECTED
                  : "#e9ecef",      // AVAILABLE
                color: isBooked || isSelected ? "#fff" : "#000",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
              }}
            >
              {seat.seat_number}
            </div>
          );
        })}
      </div>

      {/* LEGEND */}
      <div className="d-flex justify-content-center gap-4 mb-4">
        <span>⬜ Available</span>
        <span>🟦 Selected</span>
        <span>⬛ Booked</span>
      </div>

      {/* CONTINUE */}
      <div className="text-center">
        <button
          className="btn btn-primary px-4"
          disabled={!selectedSeat}
          onClick={() =>
            navigate(`/book/${scheduleId}?seat=${selectedSeat}`)
          }
        >
          Continue
        </button>
      </div>
    </div>
  );
}

export default SeatSelection;
