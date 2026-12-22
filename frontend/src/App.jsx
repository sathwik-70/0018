import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import "./App.css";
import { clearSession, getStoredUser } from "./api";
import Nav from "./components/Nav";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import AdminUsers from "./components/AdminUsers";
import Footer from "./components/Footer";
import ProtectedRoutes from "./components/ProtectedRoutes";
import RoleBasedRoutes from "./components/RoleBasedRoutes";

function Unauthorized() {
  return (
    <main className="page-container">
      <h2>Access Denied</h2>
      <p>You do not have permission to view this page.</p>
      <Link to="/dashboard">Back to Dashboard</Link>
    </main>
  );
}

function App() {
  const [user, setUser] = useState(() => getStoredUser());

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    localStorage.setItem("user", JSON.stringify(loggedInUser));
  };

  const handleLogout = () => {
    setUser(null);
    clearSession();
  };

  const isAuthenticated = Boolean(user);

  return (
    <BrowserRouter>
      <Nav user={user} onLogout={handleLogout} />
      <Routes>
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Login onLogin={handleLogin} />
            )
          }
        />
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Login onLogin={handleLogin} />
            )
          }
        />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoutes />}>
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>

        <Route element={<RoleBasedRoutes allowedRoles={["admin"]} />}>
          <Route path="/admin/users" element={<AdminUsers />} />
        </Route>

        <Route path="/unauthorised" element={<Unauthorized />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
