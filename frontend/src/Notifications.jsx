
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Bell, CheckCircle, Clock, AlertCircle } from "lucide-react";
import "./App.css";

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const currentUser = JSON.parse(
    localStorage.getItem("finditCurrentUser") || "null"
  );

  useEffect(() => {
    if (!currentUser) return;

    const savedNotifications = JSON.parse(
      localStorage.getItem("finditNotifications") || "[]"
    );

    const userNotifications = savedNotifications.filter(
      (notification) => notification.email === currentUser.email
    );

    setNotifications(userNotifications);
  }, [currentUser?.email]);

  const markAsRead = (id) => {
    const savedNotifications = JSON.parse(
      localStorage.getItem("finditNotifications") || "[]"
    );

    const updatedNotifications = savedNotifications.map((notification) =>
      notification.id === id
        ? { ...notification, read: true }
        : notification
    );

    localStorage.setItem(
      "finditNotifications",
      JSON.stringify(updatedNotifications)
    );

    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  if (!currentUser) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h2>Please log in to view notifications.</h2>
          <Link to="/login">Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ maxWidth: "750px" }}>
        <Bell size={35} />
        <h1>My Notifications</h1>
        <p>Stay updated about your lost and found reports.</p>

        <h3>
          {notifications.filter((item) => !item.read).length} Unread
          Notifications
        </h3>

        {notifications.length === 0 ? (
          <div style={{ padding: "30px" }}>
            <Bell size={40} />
            <h3>No notifications yet</h3>
            <p>Updates about your reports and claims will appear here.</p>
          </div>
        ) : (
          notifications
            .slice()
            .reverse()
            .map((notification) => (
              <div
                key={notification.id}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "10px",
                  padding: "15px",
                  marginBottom: "12px",
                  textAlign: "left",
                  background: notification.read ? "#fff" : "#eef6ff"
                }}
              >
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "10px"
                }}>
                  <strong>{notification.title}</strong>
                  {notification.read ? (
                    <CheckCircle color="green" size={20} />
                  ) : (
                    <Clock color="#2563eb" size={20} />
                  )}
                </div>

                <p>{notification.message}</p>

                <small>{notification.date}</small>

                {!notification.read && (
                  <div>
                    <button
                      onClick={() => markAsRead(notification.id)}
                      style={{ marginTop: "10px" }}
                    >
                      Mark as Read
                    </button>
                  </div>
                )}
              </div>
            ))
        )}

        <p><Link to="/dashboard">Back to Dashboard</Link></p>
        <p><Link to="/">Home</Link></p>
      </div>
    </div>
  );
}

export default Notifications;
