
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "./App.css";

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const items = JSON.parse(localStorage.getItem("finditItems") || "[]");
  const item = items.find((item) => String(item.id) === id);

  const [message, setMessage] = useState("");

  if (!item) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h2>Item Not Found</h2>
          <Link to="/browse">Back to Browse Items</Link>
        </div>
      </div>
    );
  }

  const submitClaim = (e) => {
    e.preventDefault();

    const user = JSON.parse(
      localStorage.getItem("finditCurrentUser") || "null"
    );

    if (!user) {
      navigate("/login");
      return;
    }

    if (item.email === user.email) {
      alert("You cannot claim an item reported by your own account.");
      return;
    }

    const claims = JSON.parse(
      localStorage.getItem("finditClaims") || "[]"
    );

    const alreadyClaimed = claims.some(
      (claim) =>
        claim.itemId === item.id &&
        claim.claimantEmail === user.email
    );

    if (alreadyClaimed) {
      alert("You have already submitted a claim for this item.");
      return;
    }

    const newClaim = {
      id: Date.now(),
      itemId: item.id,
      itemTitle: item.title,
      claimantName: user.name,
      claimantEmail: user.email,
      message,
      status: "Pending",
    };

    // Save claim
    localStorage.setItem(
      "finditClaims",
      JSON.stringify([...claims, newClaim])
    );

    // Create notification for the original reporter
    if (item.email) {
      const notifications = JSON.parse(
        localStorage.getItem("finditNotifications") || "[]"
      );

      const newNotification = {
        id: Date.now() + 1,
        email: item.email,
        title: "New Claim Received",
        message: `${user.name} has submitted a claim for your item: ${item.title}.`,
        date: new Date().toLocaleString(),
        read: false,
      };

      localStorage.setItem(
        "finditNotifications",
        JSON.stringify([...notifications, newNotification])
      );
    }

    alert("Claim request submitted successfully! The item reporter has been notified.");

    setMessage("");
    navigate("/browse");
  };

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ maxWidth: "650px" }}>
        <h1>{item.title}</h1>

        {item.image && (
          <img
            src={item.image}
            alt={item.title}
            style={{
              width: "100%",
              maxHeight: "300px",
              objectFit: "contain",
              borderRadius: "12px",
            }}
          />
        )}

        <p><strong>Type:</strong> {item.type}</p>
        <p><strong>Category:</strong> {item.category}</p>
        <p><strong>Location:</strong> {item.location}</p>
        <p><strong>Date:</strong> {item.date}</p>
        <p><strong>Description:</strong> {item.description}</p>
        <p><strong>Reported by:</strong> {item.reportedBy}</p>

        <hr />

        <h2>Submit a Claim Request</h2>
        <p>If this item belongs to you, explain how you can identify it.</p>

        <form onSubmit={submitClaim}>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe identifying details to help verify your claim..."
            required
          />

          <button type="submit">Submit Claim</button>
        </form>

        <p><Link to="/browse">Back to Browse Items</Link></p>
      </div>
    </div>
  );
}

export default ItemDetails;
