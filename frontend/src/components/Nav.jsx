import { NavLink, useNavigate } from "react-router-dom";
import { getStoredUser } from "../api";

export default function Nav({ user: propUser, onLogout }) {
  const navigate = useNavigate();
  const user = propUser ?? getStoredUser();
  const isAuthenticated = Boolean(user);

  const logout = () => {
    if (onLogout) {
      onLogout();
    } else {
      localStorage.removeItem("user");
    }
    navigate("/login");
  };

  const navItems = {
    admin: [
      { label: "Dashboard", path: "/dashboard" },
      { label: "User Management", path: "/admin/users" },
    ],
    student: [{ label: "Posts", path: "/dashboard" }],
  };

  const roleKey = user?.role?.toLowerCase();

  return (
    <header>
      <h2>Campusconnect</h2>
      <nav>
        {!isAuthenticated ? (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        ) : (
          <>
            {(navItems[roleKey] || []).map((item) => (
              <NavLink key={item.path} to={item.path}>
                {item.label}
              </NavLink>
            ))}
            <span>Welcome, {user.name}</span>
            <button type="button" onClick={logout}>
              Logout
            </button>
          </>
        )}
      </nav>
    </header>
  );
}
