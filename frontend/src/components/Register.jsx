import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password.length < 7) {
      setError("Password must be at least 7 characters long.");
      return;
    }

    setLoading(true);
    try {
      const { ok, data } = await apiRequest("/api/route/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, gender }),
      });

      if (!ok) {
        setError(data.message || "Registration failed.");
        return;
      }

      navigate("/login", { state: { registered: true } });
    } catch {
      setError("Could not connect to server. Make sure backend is running on port 5007.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <form className="box" onSubmit={handleSubmit}>
        <h2>Student Registration Form</h2>

        {error && <p>{error}</p>}

        <label htmlFor="name">Name :</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Enter your name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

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
          placeholder="Min 7 characters"
          minLength={7}
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="row">
          <label>Gender :</label>
          <input
            type="radio"
            id="male"
            name="gender"
            value="male"
            checked={gender === "male"}
            onChange={(e) => setGender(e.target.value)}
            required
          />
          <label htmlFor="male">Male</label>
          <input
            type="radio"
            id="female"
            name="gender"
            value="female"
            checked={gender === "female"}
            onChange={(e) => setGender(e.target.value)}
          />
          <label htmlFor="female">Female</label>
        </div>

        <div className="row">
          <input type="checkbox" id="terms" name="terms" required />
          <label htmlFor="terms">I accept the terms</label>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
        <button type="button" onClick={() => navigate("/login")}>
          Already have an account? Login
        </button>
      </form>
    </main>
  );
}
