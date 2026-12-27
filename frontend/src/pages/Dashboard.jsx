
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../App.css";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const savedUser = localStorage.getItem("finditCurrentUser");

    if (!savedUser) {
      navigate("/login");
      return;
    }

    const currentUser = JSON.parse(savedUser);
    setUser(currentUser);

    const notifications = JSON.parse(
      localStorage.getItem("finditNotifications") || "[]"
    );

    const unread = notifications.filter(
      (notification) =>
        notification.email === currentUser.email &&
        !notification.read
    );

    setUnreadCount(unread.length);
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("finditCurrentUser");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Welcome, {user.name}!</h1>
        <p>Your FindIt student dashboard.</p>

        <h3>What would you like to do?</h3>

        <p><Link to="/browse">Browse Items</Link></p>
        <p><Link to="/report">Report a Lost Item</Link></p>
        <p><Link to="/report">Report a Found Item</Link></p>
        <p><Link to="/activity">My Activity</Link></p>

        <p>
          <Link to="/notifications">
            Notifications ({unreadCount} unread)
          </Link>
        </p>

        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

export default Dashboard;
