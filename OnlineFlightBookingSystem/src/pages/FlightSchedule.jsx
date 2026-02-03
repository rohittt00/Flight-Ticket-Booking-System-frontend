import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function FlightSchedule() {
  const navigate = useNavigate();

  const [date, setDate] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [schedules, setSchedules] = useState([]);
  const [airports, setAirports] = useState([]);
  const [searched, setSearched] = useState(false);

  // 🔹 Fetch unique cities (airports) from DB
  useEffect(() => {
    fetch("http://localhost:4000/api/airports")
      .then((res) => res.json())
      .then((data) => setAirports(data))
      .catch((err) =>
        console.error("AIRPORT FETCH ERROR:", err)
      );
  }, []);

  const fetchSchedule = async () => {
    if (!date || !from || !to) {
      alert("Please select date, source and destination");
      return;
    }

    if (from === to) {
      alert("Source and destination cannot be same");
      return;
    }

    const res = await fetch(
      `http://localhost:4000/api/schedule?date=${date}&from=${from}&to=${to}`
    );

    const data = await res.json();
    setSchedules(data);
    setSearched(true);
  };

  return (
    <div className="container my-5">
      <h3 className="fw-bold mb-4">✈️ Flight Search</h3>

      {/* ================= SEARCH FILTERS ================= */}
      <div className="row mb-4 g-2 align-items-end">
        <div className="col-md-3">
          <label className="form-label fw-semibold">From</label>
          <select
            className="form-control"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          >
            <option value="">Select City</option>
            {airports.map((a) => (
              <option key={a.code} value={a.code}>
                {a.city} ({a.code})
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-3">
          <label className="form-label fw-semibold">To</label>
          <select
            className="form-control"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          >
            <option value="">Select City</option>
            {airports.map((a) => (
              <option key={a.code} value={a.code}>
                {a.city} ({a.code})
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-3">
          <label className="form-label fw-semibold">Date</label>
          <input
            type="date"
            className="form-control"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <button
            className="btn btn-primary w-100"
            onClick={fetchSchedule}
          >
            Search Flights
          </button>
        </div>
      </div>

      {/* ================= RESULTS ================= */}
      {searched && schedules.length === 0 && (
        <p className="text-muted">
          No flights available for selected route
        </p>
      )}

      {schedules.map((s) => (
        <div
          key={s.schedule_id}
          className="card mb-3 p-3 shadow-sm"
        >
          <div className="d-flex justify-content-between">
            <h6 className="fw-bold">
              Flight {s.flight_number}
            </h6>
            <span className="fw-bold text-primary">
              ₹{s.price}
            </span>
          </div>

          <p className="fw-bold mb-1">
            {s.source_city} ({s.source_code})
            {" → "}
            {s.destination_city} ({s.destination_code})
          </p>

          <p className="mb-1">
            Departure:{" "}
            {new Date(s.departure_time).toLocaleString()}
          </p>
          <p className="mb-2">
            Arrival:{" "}
            {new Date(s.arrival_time).toLocaleString()}
          </p>

          <button
            className="btn btn-primary btn-sm align-self-start"
            onClick={() =>
              navigate(`/select-seat/${s.schedule_id}`)
            }
          >
            Book Now
          </button>
        </div>
      ))}
    </div>
  );
}

export default FlightSchedule;
