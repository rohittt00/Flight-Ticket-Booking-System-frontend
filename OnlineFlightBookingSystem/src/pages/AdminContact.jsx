import { useEffect, useState } from "react";

function AdminContact() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:4000/api/admin/contact")
      .then(res => res.json())
      .then(data => {
        setMessages(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const markResolved = async (messageId) => {
    await fetch(
      `http://localhost:4000/api/admin/contact/${messageId}`,
      { method: "PUT" }
    );

    setMessages(prev =>
      prev.map(m =>
        m.message_id === messageId
          ? { ...m, status: "RESOLVED" }
          : m
      )
    );
  };

  if (loading) {
    return (
      <div className="container my-5 text-center">
        Loading contact messages...
      </div>
    );
  }

  return (
    <div className="container my-5">
      <h3 className="fw-bold mb-4">📩 Contact Requests (Admin)</h3>

      {messages.length === 0 ? (
        <p>No contact requests found</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Query</th>
                <th>Message</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {messages.map(m => (
                <tr key={m.message_id}>
                  <td>{m.name}</td>
                  <td>{m.email}</td>
                  <td>{m.mobile}</td>
                  <td>{m.query_type}</td>
                  <td style={{ maxWidth: "250px" }}>
                    {m.message}
                  </td>
                  <td>
                    <span
                      className={
                        m.status === "RESOLVED"
                          ? "badge bg-success"
                          : "badge bg-warning text-dark"
                      }
                    >
                      {m.status}
                    </span>
                  </td>
                  <td>
                    {new Date(m.created_at).toLocaleString()}
                  </td>
                  <td>
                    {m.status !== "RESOLVED" && (
                      <button
                        className="btn btn-sm btn-outline-success"
                        onClick={() =>
                          markResolved(m.message_id)
                        }
                      >
                        Mark Resolved
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}
    </div>
  );
}

export default AdminContact;
