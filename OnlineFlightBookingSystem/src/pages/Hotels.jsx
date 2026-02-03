import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Hotels.css";

function Hotels() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:4000/api/hotels")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch hotels");
        return res.json();
      })
      .then(data => {
        setHotels(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(err => {
        console.error("HOTEL FETCH ERROR:", err);
        setError("Unable to load hotels");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="container mt-5">Loading hotels...</div>;
  }

  if (error) {
    return <div className="container mt-5 text-danger">{error}</div>;
  }

  return (
    <div className="container my-5">
      <h3 className="fw-bold mb-4">🏨 Available Hotels</h3>

      {hotels.length === 0 && (
        <p className="text-muted">No hotels available</p>
      )}

      {hotels.map(h => (
        <div key={h.hotel_id} className="hotel-card mb-4">
          <div className="row g-0 align-items-center">

            {/* IMAGE */}
            <div className="col-md-4">
              <div className="hotel-img-box">
                <img
                  src={
                    h.thumbnail
                      ? `http://localhost:4000${h.thumbnail}`
                      : "https://via.placeholder.com/400x250?text=Hotel"
                  }
                  alt={h.hotel_name}
                  className="hotel-img"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/400x250?text=Hotel";
                  }}
                />
              </div>
            </div>

            {/* INFO */}
            <div className="col-md-8">
              <div className="p-4">
                <h5 className="fw-semibold mb-2">
                  {h.hotel_name} ({h.city})
                </h5>

                <p className="hotel-price">
                  ₹{h.price_per_night} <span>/ night</span>
                </p>

                <p className="hotel-rooms">
                  Available Rooms: {h.available_rooms}
                </p>

                <button
                  className="btn btn-primary btn-sm px-4"
                  onClick={() =>
                    navigate(`/hotel/book/${h.hotel_id}`)
                  }
                >
                  Book Now
                </button>
              </div>
            </div>

          </div>
        </div>
      ))}
    </div>
  );
}

export default Hotels;
