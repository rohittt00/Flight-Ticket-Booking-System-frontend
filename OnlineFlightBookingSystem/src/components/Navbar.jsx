import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark px-4"
      style={{
        backgroundColor: "rgba(0, 32, 63, 0.85)",
        backdropFilter: "blur(4px)",
      }}
    >
      <Link className="navbar-brand fw-bold" to="/">
        ✈️ETERNAFLY
      </Link>

      <div className="ms-auto d-flex align-items-center gap-3">
        {user ? (
          <>
            <span className="text-white fw-semibold">
              Welcome, {user?.name}
            </span>

            {/* ✅ ONLY ADD THIS (My Bookings) */}
            <Link
              className="btn btn-outline-light btn-sm"
              to="/bookings"
            >
              My Bookings
            </Link>

            <Link to="/hotels" className="btn btn-outline-light">
              Hotels
            </Link> 

            <Link to="/my-hotel-bookings" className="btn btn-outline-light">
            Hotel Bookings
           </Link>



            <Link className="btn btn-outline-light" to="/schedule">
           Flight Schedule
           </Link>

           <Link className="btn btn-outline-light" to="/contact-us">
           Contact Us
           </Link>


            <button
              className="btn btn-outline-light btn-sm"
              onClick={logout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="btn btn-outline-light me-2" to="">
              Home
            </Link>
            <Link className="btn btn-outline-light" to="">
              Contact Us
            </Link>
            <Link className="btn btn-outline-light" to="/login">
              Login
            </Link>
            <Link className="btn btn-outline-light" to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
