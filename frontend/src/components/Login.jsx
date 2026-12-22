import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { apiRequest } from "../api";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const justRegistered = Boolean(location.state?.registered);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { ok, data } = await apiRequest("/api/route/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!ok || !data.user) {
        setError(data.message || "Invalid email or password");
        return;
      }

      onLogin(data.user);
      navigate("/dashboard");
    } catch {
      setError("Could not connect to server. Make sure backend is running on port 5007.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <form className="box" onSubmit={handleSubmit}>
        <h2>Student Login Form</h2>

        {justRegistered && (
          <p>Registration successful! Please log in.</p>
        )}
        {error && <p>{error}</p>}

        <label htmlFor="email">Email :</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label htmlFor="password">Password :</label>
        <input
          type="password"
          id="password"
          name="password"
          placeholder="Enter your password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" id="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
        <button type="button" onClick={() => navigate("/register")}>
          Create an account? Register
        </button>
      </form>
    </main>
  );
}
