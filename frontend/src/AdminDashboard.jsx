
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./App.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [claims, setClaims] = useState([]);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const currentUser = JSON.parse(
      localStorage.getItem("finditCurrentUser") || "null"
    );

    if (!currentUser || currentUser.role !== "admin") {
      alert("Access denied! Admin login required.");
      navigate("/admin-login");
      return;
    }

    setAuthorized(true);

    setItems(JSON.parse(localStorage.getItem("finditItems") || "[]"));
    setClaims(JSON.parse(localStorage.getItem("finditClaims") || "[]"));
  }, [navigate]);

  const updateClaim = (claimId, newStatus) => {
    const updatedClaims = claims.map((claim) =>
      claim.id === claimId
        ? { ...claim, status: newStatus }
        : claim
    );

    setClaims(updatedClaims);
    localStorage.setItem("finditClaims", JSON.stringify(updatedClaims));

    const selectedClaim = claims.find(
      (claim) => claim.id === claimId
    );

    if (selectedClaim) {
      const savedNotifications = JSON.parse(
        localStorage.getItem("finditNotifications") || "[]"
      );

      const newNotification = {
        id: Date.now(),
        email: selectedClaim.claimantEmail,
        title: `Claim ${newStatus}`,
        message: `Your claim for "${selectedClaim.itemTitle}" has been ${newStatus.toLowerCase()} by the FindIt admin.`,
        date: new Date().toLocaleString(),
        read: false,
      };

      savedNotifications.push(newNotification);

      localStorage.setItem(
        "finditNotifications",
        JSON.stringify(savedNotifications)
      );
    }

    alert(`Claim ${newStatus.toLowerCase()} successfully! Student notified.`);
  };

  const logout = () => {
    localStorage.removeItem("finditCurrentUser");
    navigate("/admin-login");
  };

  if (!authorized) {
    return null;
  }

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ maxWidth: "950px" }}>
        <h1>Admin Dashboard</h1>
        <p>Manage FindIt reports and student claim requests.</p>

        <button onClick={logout}>Admin Logout</button>

        <h2>Overview</h2>

        <div style={{
          display: "flex",
          justifyContent: "space-around",
          flexWrap: "wrap",
          gap: "15px"
        }}>
          <div>
            <h2>{items.length}</h2>
            <p>Total Reports</p>
          </div>

          <div>
            <h2>{claims.length}</h2>
            <p>Total Claims</p>
          </div>

          <div>
            <h2>{claims.filter(c => c.status === "Pending").length}</h2>
            <p>Pending Claims</p>
          </div>
        </div>

        <hr />

        <h2>Reported Items</h2>

        {items.length === 0 ? (
          <p>No reports available.</p>
        ) : (
          items.map((item) => (
            <div key={item.id} style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "15px",
              textAlign: "left"
            }}>
              <h3>{item.title}</h3>
              <p>Type: {item.type}</p>
              <p>Category: {item.category}</p>
              <p>Location: {item.location}</p>
              <p>Reported by: {item.reportedBy}</p>
            </div>
          ))
        )}

        <hr />

        <h2>Student Claim Requests</h2>

        {claims.length === 0 ? (
          <p>No claim requests yet.</p>
        ) : (
          claims.map((claim) => (
            <div key={claim.id} style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "15px",
              textAlign: "left"
            }}>
              <h3>{claim.itemTitle}</h3>

              <p>Student: {claim.claimantName}</p>
              <p>Email: {claim.claimantEmail}</p>
              <p>Message: {claim.message}</p>
              <p>Status: <strong>{claim.status}</strong></p>

              {claim.status === "Pending" && (
                <div style={{
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap"
                }}>
                  <button onClick={() => updateClaim(claim.id, "Approved")}>
                    Approve
                  </button>

                  <button onClick={() => updateClaim(claim.id, "Rejected")}>
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))
        )}

        <p><Link to="/">Back to Home</Link></p>
      </div>
    </div>
  );
}

export default AdminDashboard;
