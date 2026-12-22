import { useEffect, useState } from "react";
import { apiRequest } from "../api";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [editingEmail, setEditingEmail] = useState("");
  const [editingName, setEditingName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    async function fetchUsers() {
      setLoading(true);
      setError("");
      try {
        const { ok, data } = await apiRequest("/getuser");
        if (ignore) return;
        if (!ok) {
          setError(data.message || "Failed to fetch users.");
          return;
        }
        setUsers(data.data || []);
      } catch {
        if (!ignore) setError("Could not connect to server.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    fetchUsers();
    return () => {
      ignore = true;
    };
  }, []);

  async function handleRoleToggle(user) {
    setError("");
    const nextRole = user.role === "admin" ? "student" : "admin";
    try {
      const { ok, data } = await apiRequest("/updateuserrole", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email, role: nextRole }),
      });
      if (!ok) {
        setError(data.message || "Failed to update role.");
        return;
      }
      setUsers((prev) =>
        prev.map((u) => (u._id === user._id ? { ...u, role: nextRole } : u))
      );
    } catch {
      setError("Network error updating user role.");
    }
  }

  async function handleSaveName(email) {
    setError("");
    if (!editingName.trim()) {
      setError("Name cannot be empty.");
      return;
    }
    try {
      const { ok, data } = await apiRequest("/updateuser", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name: editingName }),
      });
      if (!ok) {
        setError(data.message || "Failed to update name.");
        return;
      }
      setUsers((prev) =>
        prev.map((u) =>
          u.email === email ? { ...u, name: editingName.trim() } : u
        )
      );
      setEditingEmail("");
      setEditingName("");
    } catch {
      setError("Network error updating user name.");
    }
  }

  async function handleDelete(email) {
    setError("");
    try {
      const { ok, data } = await apiRequest("/deleteuser", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!ok) {
        setError(data.message || "Failed to delete user.");
        return;
      }
      setUsers((prev) => prev.filter((u) => u.email !== email));
    } catch {
      setError("Network error deleting user.");
    }
  }

  return (
    <main className="page-container">
      <h2>Admin — User Management</h2>
      {error && <p>{error}</p>}
      {loading ? (
        <p>Loading users...</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>
                  {editingEmail === u.email ? (
                    <input
                      type="text"
                      value={editingName}
                      onChange={(e) => setEditingName(e.target.value)}
                    />
                  ) : (
                    u.name
                  )}
                </td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>
                  {editingEmail === u.email ? (
                    <>
                      <button type="button" onClick={() => handleSaveName(u.email)}>
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingEmail("");
                          setEditingName("");
                        }}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingEmail(u.email);
                        setEditingName(u.name);
                      }}
                    >
                      Edit Name
                    </button>
                  )}
                  <button type="button" onClick={() => handleRoleToggle(u)}>
                    Switch to {u.role === "admin" ? "student" : "admin"}
                  </button>
                  <button type="button" onClick={() => handleDelete(u.email)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
