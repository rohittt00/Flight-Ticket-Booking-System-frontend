import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function BookTicket() {
  const { scheduleId } = useParams();
  const navigate = useNavigate();

  const user_id = Number(localStorage.getItem("user_id"));

  const [passengers, setPassengers] = useState([
    { passenger_name: "", gender: "Male", age: "" }
  ]);

  const handleChange = (index, field, value) => {
    const updated = [...passengers];
    updated[index][field] = value;
    setPassengers(updated);
  };

  const addPassenger = () => {
    setPassengers([
      ...passengers,
      { passenger_name: "", gender: "Male", age: "" }
    ]);
  };

  const handleBooking = async () => {
    try {
      // 🔐 login check
      if (!user_id) {
        alert("Please login first");
        navigate("/login");
        return;
      }

      // ✅ passenger validation
      for (let p of passengers) {
        if (!p.passenger_name || !p.age || !p.gender) {
          alert("Please fill all passenger details");
          return;
        }
      }

      // 🔥 CREATE BOOKING (TABLE KE HISAAB SE)
      const bookingRes = await fetch(
        "http://localhost:4000/api/booking/create",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            user_id: user_id,
            schedule_id: Number(scheduleId)
          })
        }
      );

      const bookingData = await bookingRes.json();

      if (!bookingRes.ok) {
        alert(bookingData.message || "Booking failed");
        return;
      }

      const bookingId = bookingData.booking_id;

      // 🔥 ADD PASSENGERS
      for (let p of passengers) {
        await fetch("http://localhost:4000/api/passenger/add", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            booking_id: bookingId,
            passenger_name: p.passenger_name,
            age: Number(p.age),
            gender: p.gender
          })
        });
      }

      alert("Booking successful!");
      navigate(`/payment/${bookingId}`);

    } catch (err) {
      console.error(err);
      alert("Server error during booking");
    }
  };

  return (
    <div className="container my-5">
      <h5 className="fw-bold mb-3">
        ✈️ Flight Booking (Schedule ID: {scheduleId})
      </h5>

      {passengers.map((p, index) => (
        <div key={index} className="row mb-2">
          <div className="col-md-4">
            <input
              className="form-control"
              placeholder="Passenger Name"
              value={p.passenger_name}
              onChange={(e) =>
                handleChange(index, "passenger_name", e.target.value)
              }
            />
          </div>

          <div className="col-md-3">
            <select
              className="form-select"
              value={p.gender}
              onChange={(e) =>
                handleChange(index, "gender", e.target.value)
              }
            >
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          <div className="col-md-3">
            <input
              type="number"
              className="form-control"
              placeholder="Age"
              value={p.age}
              onChange={(e) =>
                handleChange(index, "age", e.target.value)
              }
            />
          </div>

          <div className="col-md-2">
            {index === passengers.length - 1 && (
              <button className="btn btn-warning" onClick={addPassenger}>
                Add
              </button>
            )}
          </div>
        </div>
      ))}

      <button
        className="btn btn-primary w-100 mt-3"
        onClick={handleBooking}
      >
        Book Ticket
      </button>
    </div>
  );
}

export default BookTicket;
