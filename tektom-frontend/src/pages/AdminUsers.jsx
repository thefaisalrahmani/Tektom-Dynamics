
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../Services/api";
import AdminSidebar from "../components/AdminSidebar";
import "./AdminUsers.css";

function AdminUsers() {
  const navigate = useNavigate();

  const adminInfo = JSON.parse(
    localStorage.getItem("adminInfo") || "{}"
  );

  const token = localStorage.getItem("adminToken");

  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
  });

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [editingUser, setEditingUser] = useState(null);
  const [saving, setSaving] = useState(false);

  // Fetch all users
  const fetchUsers = async () => {
    try {
      setError("");

      const response = await API.get("/api/admin/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUsers(response.data.users || []);

      setStats({
        totalUsers: response.data.totalUsers || 0,
        activeUsers: response.data.activeUsers || 0,
        inactiveUsers: response.data.inactiveUsers || 0,
      });
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminInfo");
        navigate("/admin/login");
      } else {
        setError(
          err.response?.data?.message ||
            "Unable to load users. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminInfo");
    navigate("/admin/login");
  };

  // Search users
  const filteredUsers = users.filter((user) => {
    const searchValue = search.toLowerCase().trim();

    return (
      user.name?.toLowerCase().includes(searchValue) ||
      user.email?.toLowerCase().includes(searchValue) ||
      user.phone?.toLowerCase().includes(searchValue)
    );
  });

  // Format date
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Open edit form
  const handleEdit = (user) => {
    setSuccess("");
    setError("");

    setEditingUser({
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
    });
  };

  // Save edited user
  const handleUpdateUser = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      await API.put(
        `/api/admin/users/${editingUser._id}`,
        {
          name: editingUser.name,
          email: editingUser.email,
          phone: editingUser.phone,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setEditingUser(null);
      setSuccess("User details updated successfully.");

      await fetchUsers();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to update user details."
      );
    } finally {
      setSaving(false);
    }
  };

  // Activate or deactivate user
  const handleToggleStatus = async (user) => {
    const newStatus =
      user.status === "active" ? "inactive" : "active";

    const confirmed = window.confirm(
      `Are you sure you want to ${
        newStatus === "active" ? "activate" : "deactivate"
      } ${user.name}'s account?`
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await API.patch(
        `/api/admin/users/${user._id}/status`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccess(
        `User ${newStatus === "active" ? "activated" : "deactivated"} successfully.`
      );

      await fetchUsers();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to update user status."
      );
    }
  };

  // Delete user
  const handleDeleteUser = async (user) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete ${user.name}'s account? This action cannot be undone.`
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await API.delete(`/api/admin/users/${user._id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setSuccess("User deleted successfully.");

      await fetchUsers();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to delete user."
      );
    }
  };

  return (
    <div className="admin-dashboard">

      {/* Sidebar */}
      <AdminSidebar
        activePage="users"
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <main className="admin-dashboard-main">

        {/* Header */}
        <header className="admin-dashboard-header">
          <div>
            <h1>User Management</h1>
            <p>View and manage registered user accounts.</p>
          </div>

          <div className="admin-profile">
            <div className="admin-avatar">
              {(adminInfo.name || "A").charAt(0).toUpperCase()}
            </div>

            <div>
              <strong>{adminInfo.name || "Admin"}</strong>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        <div className="admin-users-content">

          {/* Statistics */}
          <section className="admin-users-stats">

            <div className="admin-users-stat-card total">
              <span>Total Users</span>
              <h2>{loading ? "..." : stats.totalUsers}</h2>
            </div>

            <div className="admin-users-stat-card active">
              <span>Active Users</span>
              <h2>{loading ? "..." : stats.activeUsers}</h2>
            </div>

            <div className="admin-users-stat-card inactive">
              <span>Inactive Users</span>
              <h2>{loading ? "..." : stats.inactiveUsers}</h2>
            </div>

          </section>

          {/* Users Table Section */}
          <section className="admin-users-section">

            <div className="admin-users-heading">
              <div>
                <h2>Registered Users</h2>
                <p>Manage all users registered on your website.</p>
              </div>

              <button
                className="admin-users-refresh"
                onClick={fetchUsers}
                disabled={loading}
              >
                Refresh
              </button>
            </div>

            {/* Search */}
            <div className="admin-users-search">
              <input
                type="text"
                placeholder="Search by name, email or phone..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Messages */}
            {error && (
              <div className="admin-users-error">
                {error}
              </div>
            )}

            {success && (
              <div className="admin-users-success">
                {success}
              </div>
            )}

            {/* Loading */}
            {loading ? (
              <div className="admin-users-empty">
                Loading users...
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="admin-users-empty">
                {search
                  ? "No users found matching your search."
                  : "No registered users found."}
              </div>
            ) : (

              /* Users Table */
              <div className="admin-users-table-wrapper">
                <table className="admin-users-table">

                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Phone</th>
                      <th>Registered Date</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr key={user._id}>

                        <td>
                          <div className="admin-user-info">
                            <strong>{user.name}</strong>
                            <span>{user.email}</span>
                          </div>
                        </td>

                        <td>{user.phone}</td>

                        <td>{formatDate(user.createdAt)}</td>

                        <td>
                          <span
                            className={`admin-user-status ${user.status}`}
                          >
                            {user.status}
                          </span>
                        </td>

                        <td>
                          <div className="admin-user-actions">

                            <button
                              className="user-edit-btn"
                              onClick={() => handleEdit(user)}
                            >
                              Edit
                            </button>

                            <button
                              className={
                                user.status === "active"
                                  ? "user-deactivate-btn"
                                  : "user-activate-btn"
                              }
                              onClick={() => handleToggleStatus(user)}
                            >
                              {user.status === "active"
                                ? "Deactivate"
                                : "Activate"}
                            </button>

                            <button
                              className="user-delete-btn"
                              onClick={() => handleDeleteUser(user)}
                            >
                              Delete
                            </button>

                          </div>
                        </td>

                      </tr>
                    ))}
                  </tbody>

                </table>
              </div>
            )}

          </section>
        </div>
      </main>

      {/* Edit User Modal */}
      {editingUser && (
        <div
          className="admin-user-modal-overlay"
          onClick={() => setEditingUser(null)}
        >
          <div
            className="admin-user-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-user-modal-header">
              <div>
                <h2>Edit User</h2>
                <p>Update registered user information.</p>
              </div>

              <button
                type="button"
                onClick={() => setEditingUser(null)}
                className="admin-user-modal-close"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleUpdateUser}>

              <div className="admin-user-form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={editingUser.name}
                  onChange={(e) =>
                    setEditingUser({
                      ...editingUser,
                      name: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="admin-user-form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={editingUser.email}
                  onChange={(e) =>
                    setEditingUser({
                      ...editingUser,
                      email: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="admin-user-form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  value={editingUser.phone}
                  onChange={(e) =>
                    setEditingUser({
                      ...editingUser,
                      phone: e.target.value,
                    })
                  }
                  required
                />
              </div>

              {error && (
                <div className="admin-users-error">
                  {error}
                </div>
              )}

              <div className="admin-user-modal-actions">
                <button
                  type="button"
                  className="user-cancel-btn"
                  onClick={() => setEditingUser(null)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="user-save-btn"
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default AdminUsers;
