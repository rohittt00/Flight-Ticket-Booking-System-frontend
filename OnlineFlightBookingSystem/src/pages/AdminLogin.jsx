import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:4000/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Login failed");
        return;
      }

      // ✅ Admin session save
      localStorage.setItem("admin", JSON.stringify(data.admin));
      navigate("/admin/dashboard");

    } catch (err) {
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* LEFT IMAGE */}
        <div style={styles.left}>
          <div style={styles.overlay}>
            <h2 style={styles.leftTitle}>
              Get Better Travel Experience
            </h2>
            <p style={styles.leftText}>
              Admin panel to manage flights, schedules & bookings
            </p>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div style={styles.right}>
          <h3 style={styles.heading}>Welcome Back 👋</h3>
          <p style={styles.sub}>Admin Login</p>

          <form onSubmit={handleSubmit} style={{ width: "100%" }}>
            <div style={styles.group}>
              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={styles.input}
                placeholder="admin@gmail.com"
              />
            </div>

            <div style={styles.group}>
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={styles.input}
                placeholder="••••••••"
              />
            </div>

            <button type="submit" disabled={loading} style={styles.button}>
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;

/* =======================
   STYLES (JS OBJECT)
======================= */
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
  },
  card: {
    width: "900px",
    height: "520px",
    background: "#fff",
    borderRadius: "18px",
    display: "flex",
    overflow: "hidden",
    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
  },
  left: {
    flex: 1,
    backgroundImage:
      "url('https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&w=1200&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(0,0,0,0.45)",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "40px",
  },
  leftTitle: {
    fontSize: "32px",
    fontWeight: "700",
    marginBottom: "10px",
  },
  leftText: {
    fontSize: "16px",
    opacity: 0.9,
  },
  right: {
    flex: 1,
    padding: "50px 40px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  heading: {
    fontSize: "28px",
    fontWeight: "700",
  },
  sub: {
    color: "#666",
    marginBottom: "30px",
  },
  group: {
    marginBottom: "18px",
  },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "15px",
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "#6c63ff",
    border: "none",
    borderRadius: "10px",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
  },
};

