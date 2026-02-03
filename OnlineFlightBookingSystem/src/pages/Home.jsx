import { useEffect, useState } from "react";


const images = [
  "/flight-bg.jpg",
  "/flight-pg5.jpg",
  "/flight-pg6.jpg",
  "/flight-pg8.jpg",
];

function Home() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-light">

      {/* ================= HERO SECTION ================= */}
      <div
        className="position-relative"
        style={{
          height: "80vh",
          backgroundImage: `url(${images[index]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transition: "background-image 1s ease-in-out",
        }}
      >
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{ backgroundColor: "rgba(0,0,0,0.45)" }}
        />
      </div>

      {/* ================= OFFERS ================= */}
      <div className="container my-5" backgroundColor="#88f9fa">
        <h3 className="fw-bold mb-4">Offers</h3>
        <div className="row g-4">
          {[
            "Flat 20% OFF on Flights",
            "Student Fare Discount",
            "Weekend Special Deals",
          ].map((offer) => (
            <div key={offer} className="col-md-4">
              <div className="card shadow-sm p-4 h-100 border-0">
                <h5 className="fw-bold">{offer}</h5>
                <p className="text-muted mb-0">
                  Limited period offer on domestic & international flights.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= POPULAR ROUTES ================= */}
      <div className="container mb-5">
        <h3 className="fw-bold mb-4">Popular Flight Routes</h3>
        <div className="row g-4">
          {[
            ["Delhi Flights", "Via Mumbai, Bengaluru, Pune, Goa"],
            ["Mumbai Flights", "Via Delhi, Chennai, Ahmedabad"],
            ["Bangalore Flights", "Via Delhi, Mumbai, Hyderabad"],
            ["Hyderabad Flights", "Via Mumbai, Delhi"],
            ["Goa Flights", "Via Delhi, Mumbai"],
            ["Chennai Flights", "Via Mumbai, Delhi"],
          ].map(([title, desc]) => (
            <div key={title} className="col-md-4">
              <div className="card shadow-sm p-4 h-100 border-0">
                <h5 className="fw-bold">{title}</h5>
                <p className="text-muted mb-0">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= ETERNAFLY INFO SECTION ================= */}
      <div className="container my-5">
        <div className="card shadow-sm border-0 p-4">
          <h4 className="fw-bold mb-3">ETERNAFLY</h4>
          <p className="small text-muted">
            About Us, Investor Relations, Careers, Sustainability, ETERNAFLY Foundation,
            Legal Notices, CSR Policy & Committee, myBiz for Corporate Travel,
            myPartner - Travel Agent Portal, List your hotel, Advertise with Us,
            Holiday Franchise, Travel Experiences, Things to Do in Malaysia,
            Things to Do in Singapore
          </p>

          <h5 className="fw-bold mt-4">Quick Links</h5>
          <p className="small text-muted">
            Delhi Chennai Flights, Delhi Mumbai Flights, Delhi Goa Flights,
            Chennai Mumbai Flights, Mumbai Hyderabad Flights, Hotels in Delhi,
            Hotels in Mumbai, Hotels in Goa, Honeymoon Packages, Kerala Packages,
            Kashmir Packages, Goa Packages, Thailand Packages
          </p>

          <h5 className="fw-bold mt-4">About the Site</h5>
          <p className="small text-muted">
            Customer Support, Payment Security, Privacy Policy, Cookie Policy,
            User Agreement, Terms of Service, Franchise Offices, Make a Payment,
            Work From Home, Escalation Channel, Report Security Issues
          </p>

          <h5 className="fw-bold mt-4">Important Links</h5>
          <p className="small text-muted">
            Cheap Flights, Flight Status, Domestic Airlines, International Airlines,
            Air India, Indigo, SpiceJet, Air Asia, Trip Ideas, Beaches,
            Honeymoon Destinations, Popular Destinations
          </p>

          <h5 className="fw-bold mt-4">Corporate Travel</h5>
          <p className="small text-muted">
            Business Travel, Corporate Travel Management, Corporate Hotel Booking,
            Corporate Flight Booking, Expense Management, GST on Hotel Rooms,
            GST on Flight Tickets, Travel & Expense Solutions
          </p>

          <h5 className="fw-bold mt-4">Product Offering</h5>
          <p className="small text-muted">
            Flights, International Flights, Charter Flights, Hotels,
            International Hotels, Homestays and Villas, Holidays in India,
            International Holidays, Cabs, Bus Tickets, Train Tickets,
            Forex Card, Travel Insurance, Gift Cards
          </p>

          <h5 className="fw-bold mt-4">Why ETERNAFLY?</h5>
          <p className="small text-muted">
            Established to deliver seamless travel experiences, ETERNAFLY offers
            competitive fares, exclusive discounts, easy booking, instant refunds,
            and 24/7 customer support to make every journey smooth and memorable.
          </p>

          <h5 className="fw-bold mt-4">Booking Flights with ETERNAFLY</h5>
          <p className="small text-muted">
            With ETERNAFLY, find the best deals on domestic and international flights.
            Compare prices, select preferred airlines, enjoy instant notifications,
            and book your travel with confidence.
          </p>

          <h5 className="fw-bold mt-4">Domestic Flights with ETERNAFLY</h5>
          <p className="small text-muted">
            Experience great value with lowest fare guarantee, flexible rebooking,
            instant refunds, fare comparisons, and special discounts on domestic flights.
          </p>
        </div>
      </div>

      {/* ================= FOOTER ================= */}
      <footer className="bg-dark text-white py-4">
        <div className="container text-center">
          <p className="mb-1">
            © 2026 ETERNAFLY Pvt. Ltd. All Rights Reserved.
          </p>
          <small className="text-muted">
            Instagram | Facebook | LinkedIn | X
          </small>
        </div>
      </footer>

    </div>
  );
}

export default Home;
