import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";

function Payment() {
  const navigate = useNavigate();
  const { bookingId } = useParams();

  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardHolder, setCardHolder] = useState("");

  const handlePayment = async (e) => {
    e.preventDefault();

    // 🔒 basic validation
    if (!cardNumber || !expiry || !cvv || !cardHolder) {
      alert("Please fill all payment details");
      return;
    }

    try {
      // 🔥 REAL PAYMENT INSERT
      const response = await fetch("http://localhost:4000/api/payment/pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          booking_id: bookingId,
          amount: 3500,              // 👉 later dynamic hoga
          payment_method: "CARD",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Payment failed");
        return;
      }

      alert("Payment Successful!");
      navigate(`/ticket/${bookingId}`);

    } catch (error) {
      console.error("Payment error:", error);
      alert("Server error during payment");
    }
  };

  return (
    <div
      className="container-fluid min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/flight-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <form
        onSubmit={handlePayment}
        className="card shadow-lg p-4"
        style={{ width: "420px", borderRadius: "12px" }}
      >
        <h4 className="fw-bold text-center mb-4">Confirm Payment</h4>

        {/* CARD TYPE */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <span className="fw-semibold">Credit / Debit Card</span>
          <span>💳 VISA&nbsp;&nbsp;💳 MASTER&nbsp;&nbsp;💳 AMEX</span>
        </div>

        {/* CARD NUMBER */}
        <div className="mb-3">
          <label className="form-label">Card Number</label>
          <input
            type="text"
            className="form-control"
            placeholder="1234 5678 9012 3456"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            required
          />
        </div>

        {/* EXPIRY + CVV */}
        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Expiry Date</label>
            <input
              type="month"
              className="form-control"
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">CVV</label>
            <input
              type="password"
              className="form-control"
              placeholder="***"
              value={cvv}
              onChange={(e) => setCvv(e.target.value)}
              required
            />
          </div>
        </div>

        {/* CARD HOLDER */}
        <div className="mb-4">
          <label className="form-label">Card Holder Name</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter card holder name"
            value={cardHolder}
            onChange={(e) => setCardHolder(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100 fw-bold">
          Make Payment
        </button>

        <p className="text-muted small text-center mt-3">
          🔒 Your payment is secured with 256-bit encryption
        </p>
      </form>
    </div>
  );
}

export default Payment;

