import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("finditUsers") || "[]");

    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      alert("Invalid email or password.");
      return;
    }

    localStorage.setItem("finditCurrentUser", JSON.stringify(user));
    navigate("/dashboard");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Welcome Back!</h1>
        <p>Login to your FindIt account.</p>

        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="College email"
            value={email} onChange={(e) => setEmail(e.target.value)}
            required />

          <input type="password" placeholder="Password"
            value={password} onChange={(e) => setPassword(e.target.value)}
            required />

          <button type="submit">Login</button>
        </form>

        <p>Don't have an account? <Link to="/register">Register</Link></p>
        <Link to="/">Back to Home</Link>
      </div>
    </div>
  );
}

export default Login;
