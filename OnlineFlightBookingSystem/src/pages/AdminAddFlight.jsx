import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar";

function AdminAddFlight() {
  const navigate = useNavigate();

  const [flightNumber, setFlightNumber] = useState("");
  const [airlineId, setAirlineId] = useState("");
  const [aircraftId, setAircraftId] = useState("");
  const [sourceAirport, setSourceAirport] = useState("");
  const [destinationAirport, setDestinationAirport] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ SUBMIT → ADD FLIGHT → DASHBOARD REDIRECT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !flightNumber ||
      !airlineId ||
      !aircraftId ||
      !sourceAirport ||
      !destinationAirport
    ) {
      alert("Please fill all fields");
      return;
    }

    if (sourceAirport === destinationAirport) {
      alert("Source and destination cannot be same");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:4000/api/admin/add-flight", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          flight_number: flightNumber,
          airline_id: Number(airlineId),
          aircraft_id: Number(aircraftId),
          source_airport: Number(sourceAirport),
          destination_airport: Number(destinationAirport),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Failed to add flight");
        return;
      }

      alert("Flight added successfully!");

      // 🔥 DIRECT DASHBOARD REDIRECT
      navigate("/admin/dashboard");

    } catch (error) {
      console.error(error);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* ADMIN NAVBAR */}
      <AdminNavbar />

      {/* PAGE CONTENT */}
      <div style={{ padding: "30px", maxWidth: "900px", margin: "auto" }}>
        <h2>✈️ Add New Flight</h2>
        <p style={{ color: "#777", marginBottom: "25px" }}>
          Enter flight details to add a new flight
        </p>

        <form
          onSubmit={handleSubmit}
          style={{
            background: "#fff",
            padding: "30px",
            borderRadius: "14px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
          }}
        >
          <Field
            label="Flight Number"
            placeholder="AI101 / 6E202"
            value={flightNumber}
            onChange={setFlightNumber}
          />

          <Field
            label="Airline ID"
            placeholder="Enter Airline ID"
            value={airlineId}
            onChange={setAirlineId}
            type="number"
          />

          <Field
            label="Aircraft ID"
            placeholder="Enter Aircraft ID"
            value={aircraftId}
            onChange={setAircraftId}
            type="number"
          />

          <Field
            label="Source Airport ID"
            placeholder="Enter Source Airport ID"
            value={sourceAirport}
            onChange={setSourceAirport}
            type="number"
          />

          <Field
            label="Destination Airport ID"
            placeholder="Enter Destination Airport ID"
            value={destinationAirport}
            onChange={setDestinationAirport}
            type="number"
          />

          <button
            type="submit"
            style={primaryBtn}
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}

/* INPUT FIELD */
function Field({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div style={{ marginBottom: "18px" }}>
      <label
        style={{
          fontWeight: "bold",
          marginBottom: "6px",
          display: "block",
        }}
      >
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          fontSize: "15px",
        }}
      />
    </div>
  );
}

const primaryBtn = {
  width: "100%",
  padding: "12px",
  background: "linear-gradient(135deg,#36d1dc,#5b86e5)",
  color: "#fff",
  border: "none",
  borderRadius: "10px",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer",
};

export default AdminAddFlight;
