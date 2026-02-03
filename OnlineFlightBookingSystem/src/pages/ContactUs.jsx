import { useState } from "react";
import "./ContactUs.css";

function ContactUs() {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    queryType: "",
    message: ""
  });

  const [statusMsg, setStatusMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.mobile || !form.message) {
      setStatusMsg("❌ Please fill all required fields");
      return;
    }

    setLoading(true);
    setStatusMsg("");

    const res = await fetch("http://localhost:4000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id: user?.user_id || null,
        name: form.name,
        email: form.email,
        mobile: form.mobile,
        queryType: form.queryType,
        message: form.message
      })
    });

    const data = await res.json();

    if (res.ok) {
      setStatusMsg(
        "✅ Your request has been submitted successfully. Our team will contact you soon."
      );
      setForm({
        name: "",
        email: "",
        mobile: "",
        queryType: "",
        message: ""
      });
    } else {
      setStatusMsg("❌ Failed to submit request");
    }

    setLoading(false);
  };

  return (
    <div className="contact-page">

      {/* HERO */}
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>
          We’re here to help you with bookings, payments, and travel support.
        </p>
      </div>

      {/* CONTENT */}
      <div className="container contact-container">
        <div className="row g-4">

          {/* LEFT */}
          <div className="col-md-5">
            <div className="contact-card">
              <h4>📞 Get in Touch</h4>
              <p>
                <strong>ETERNAFLY Pvt. Ltd.</strong><br />
                Andheri East, Mumbai – 400069
              </p>
              <p>📧 support@eternafly.com</p>
              <p>☎️ +91 98765 43210</p>
              <p>🕒 24×7 Customer Support</p>
            </div>
          </div>

          {/* RIGHT */}
          <div className="col-md-7">
            <div className="contact-card">
              <h4>✉️ Send Us a Message</h4>

              {statusMsg && (
                <div className="alert alert-info">
                  {statusMsg}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row g-3">

                  <div className="col-md-6">
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Full Name"
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Email Address"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="text"
                      name="mobile"
                      className="form-control"
                      placeholder="Mobile Number"
                      value={form.mobile}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <select
                      name="queryType"
                      className="form-control"
                      value={form.queryType}
                      onChange={handleChange}
                    >
                      <option value="">Query Type</option>
                      <option>Flight Booking Issue</option>
                      <option>Hotel Booking Issue</option>
                      <option>Payment / Refund</option>
                      <option>Seat Selection</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <textarea
                      name="message"
                      className="form-control"
                      rows="4"
                      placeholder="Write your message..."
                      value={form.message}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12">
                    <button
                      type="submit"
                      className="btn btn-primary w-100"
                      disabled={loading}
                    >
                      {loading ? "Submitting..." : "Submit Request"}
                    </button>
                  </div>

                </div>
              </form>
            </div>
          </div>

        </div>
      </div>

      <div className="contact-footer">
        <p>© 2026 ETERNAFLY Pvt. Ltd.</p>
      </div>
    </div>
  );
}

export default ContactUs;
