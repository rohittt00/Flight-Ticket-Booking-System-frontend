import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ ADD
import AdminNavbar from "../components/AdminNavbar";

function AdminAllFlights() {
  const navigate = useNavigate();               // ✅ ADD
  const [flights, setFlights] = useState([]);
  const [editingFlight, setEditingFlight] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchFlights();
  }, []);

  const fetchFlights = async () => {
    const res = await fetch("http://localhost:4000/api/admin/flights");
    const data = await res.json();
    setFlights(data);
  };

  const deleteFlight = async (id) => {
    if (!window.confirm("Delete this flight?")) return;

    await fetch(`http://localhost:4000/api/admin/flight/${id}`, {
      method: "DELETE",
    });

    setFlights(flights.filter((f) => f.flight_id !== id));
  };

  // 🔥 UPDATE → DASHBOARD REDIRECT
  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(
        `http://localhost:4000/api/admin/flight/${editingFlight.flight_id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editingFlight),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Update failed");
        return;
      }

      alert("Flight updated successfully!");

      // 🔥 DIRECT DASHBOARD
      navigate("/admin/dashboard");

    } catch (err) {
      console.error(err);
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
      <AdminNavbar />

      <div style={{ padding: "30px", maxWidth: "1100px", margin: "auto" }}>
        <h2>✈️ All Flights</h2>
        <p style={{ color: "#777", marginBottom: "25px" }}>
          Manage all flights available in the system
        </p>

        {/* EDIT FORM */}
        {editingFlight && (
          <form
            onSubmit={handleUpdate}
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "14px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
              marginBottom: "30px",
            }}
          >
            <h3 style={{ marginBottom: "15px" }}>✏️ Update Flight</h3>

            <Field
              label="Flight Number"
              value={editingFlight.flight_number}
              onChange={(val) =>
                setEditingFlight({
                  ...editingFlight,
                  flight_number: val,
                })
              }
            />

            <Field
              label="Airline ID"
              type="number"
              value={editingFlight.airline_id}
              onChange={(val) =>
                setEditingFlight({
                  ...editingFlight,
                  airline_id: val,
                })
              }
            />

            <Field
              label="Aircraft ID"
              type="number"
              value={editingFlight.aircraft_id}
              onChange={(val) =>
                setEditingFlight({
                  ...editingFlight,
                  aircraft_id: val,
                })
              }
            />

            <Field
              label="Source Airport ID"
              type="number"
              value={editingFlight.source_airport}
              onChange={(val) =>
                setEditingFlight({
                  ...editingFlight,
                  source_airport: val,
                })
              }
            />

            <Field
              label="Destination Airport ID"
              type="number"
              value={editingFlight.destination_airport}
              onChange={(val) =>
                setEditingFlight({
                  ...editingFlight,
                  destination_airport: val,
                })
              }
            />

            <div style={{ display: "flex", gap: "15px" }}>
              <button
                type="submit"
                disabled={loading}
                style={primaryBtn}
              >
                {loading ? "Updating..." : "Submit"}
              </button>

              <button
                type="button"
                onClick={() => setEditingFlight(null)}
                style={secondaryBtn}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* FLIGHT CARDS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "20px",
          }}
        >
          {flights.map((f) => (
            <div
              key={f.flight_id}
              style={{
                background: "#fff",
                padding: "20px",
                borderRadius: "14px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
              }}
            >
              <h4>{f.flight_number}</h4>
              <p><b>Airline:</b> {f.airline_id}</p>
              <p><b>Aircraft:</b> {f.aircraft_id}</p>
              <p>
                <b>Route:</b> {f.source_airport} → {f.destination_airport}
              </p>

              <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
                <button
                  style={{
                    flex: 1,
                    background: "#0dcaf0",
                    border: "none",
                    borderRadius: "8px",
                    padding: "10px",
                    cursor: "pointer",
                  }}
                  onClick={() => setEditingFlight(f)}
                >
                  EDIT
                </button>

                <button
                  style={{
                    flex: 1,
                    background: "#dc3545",
                    color: "#fff",
                    border: "none",
                    borderRadius: "8px",
                    padding: "10px",
                    cursor: "pointer",
                  }}
                  onClick={() => deleteFlight(f.flight_id)}
                >
                  DELETE
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* INPUT FIELD */
function Field({ label, value, onChange, type = "text" }) {
  return (
    <div style={{ marginBottom: "15px" }}>
      <label style={{ fontWeight: "bold", marginBottom: "6px", display: "block" }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />
    </div>
  );
}

const primaryBtn = {
  flex: 1,
  padding: "12px",
  background: "linear-gradient(135deg,#36d1dc,#5b86e5)",
  color: "#fff",
  border: "none",
  borderRadius: "10px",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer",
};

const secondaryBtn = {
  flex: 1,
  padding: "12px",
  background: "#ddd",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
};

export default AdminAllFlights;
