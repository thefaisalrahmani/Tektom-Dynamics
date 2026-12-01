
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../Services/api";
import "./AdminDashboard.css";
import AdminSidebar from "../components/AdminSidebar";

function AdminDashboard() {
  const navigate = useNavigate();

  const adminInfo = JSON.parse(localStorage.getItem("adminInfo") || "{}");
  const token = localStorage.getItem("adminToken");

  const [stats, setStats] = useState({
    totalApplications: 0,
    newApplications: 0,
    underReviewApplications: 0,
    shortlistedApplications: 0,
    rejectedApplications: 0,
    selectedApplications: 0,
    totalContactEnquiries: 0,
  });

  const [recentCandidates, setRecentCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch dashboard statistics and recent candidates
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsResponse, candidatesResponse] = await Promise.all([
          API.get("/api/admin/dashboard", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),

          API.get("/api/candidates", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
        ]);

        const candidates = candidatesResponse.data.candidates || [];

        const getCount = (status) =>
          candidates.filter(
            (candidate) =>
              (candidate.application_status || "New") === status
          ).length;

        setStats({
          totalApplications: candidates.length,
          newApplications: getCount("New"),
          underReviewApplications: getCount("Under Review"),
          shortlistedApplications: getCount("Shortlisted"),
          rejectedApplications: getCount("Rejected"),
          selectedApplications: getCount("Selected"),
          totalContactEnquiries:
            statsResponse.data.stats?.totalContactEnquiries || 0,
        });

        setRecentCandidates(candidates.slice(0, 5));
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);

        if (error.response?.status === 401) {
          localStorage.removeItem("adminToken");
          localStorage.removeItem("adminInfo");
          navigate("/admin/login");
        } else {
          setError("Unable to load dashboard data. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [token, navigate]);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminInfo");
    navigate("/admin/login");
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Status class
  const getStatusClass = (status) =>
    `status-${(status || "New").toLowerCase().replace(/\s+/g, "-")}`;

  const statCards = [
    {
      label: "Total Applications",
      value: stats.totalApplications,
      icon: "users",
      color: "blue",
    },
    {
      label: "New Applications",
      value: stats.newApplications,
      icon: "inbox",
      color: "cyan",
    },
    {
      label: "Under Review",
      value: stats.underReviewApplications,
      icon: "clock",
      color: "orange",
    },
    {
      label: "Shortlisted",
      value: stats.shortlistedApplications,
      icon: "user-check",
      color: "purple",
    },
    {
      label: "Selected",
      value: stats.selectedApplications,
      icon: "check-circle",
      color: "green",
    },
    {
      label: "Rejected",
      value: stats.rejectedApplications,
      icon: "user-x",
      color: "red",
    },
    {
      label: "Contact Enquiries",
      value: stats.totalContactEnquiries,
      icon: "mail",
      color: "indigo",
    },
  ];

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
    <AdminSidebar
      activePage="dashboard"
      onLogout={handleLogout}
    />

      {/* Main Content */}
      <main className="admin-dashboard-main">
        {/* Header */}
        <header className="admin-dashboard-header">
          <div>
            <h1>Tektom Dynamics</h1>
            <p>Welcome back, {adminInfo.name || "Admin"}!</p>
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

        {/* Dashboard Content */}
        <div className="dashboard-content">
          {/* Statistics Heading */}
          <div className="dashboard-section-heading">
            <div>
              <h2>Overview</h2>
              <p>Here is what's happening with your applications.</p>
            </div>
          </div>

          {/* Statistics Cards */}
          <section className="admin-stats-grid">
            {statCards.map((card) => (
              <div className="admin-stat-card" key={card.label}>
                <div className="admin-stat-top">
                  <span>{card.label}</span>

                  <div className={`admin-stat-icon ${card.color}`}>
                    <span>{card.icon}</span>
                  </div>
                </div>

                <h2>{loading ? "..." : card.value}</h2>
              </div>
            ))}
          </section>

          {/* Quick Actions */}
          <section className="dashboard-quick-actions">
            <div className="dashboard-section-heading">
              <div>
                <h2>Quick Actions</h2>
                <p>Manage your applications, enquiries, and job openings.</p>
              </div>
            </div>

            <div className="quick-action-grid">
              {/* Manage Candidates */}
              <Link
                to="/admin/candidates"
                className="quick-action-card"
              >
                <div className="quick-action-icon candidates-icon">
                  <span>Users</span>
                </div>

                <div>
                  <h3>Manage Candidates</h3>
                  <p>View applications and update candidate status.</p>
                </div>

                <span className="quick-action-arrow">→</span>
              </Link>

              {/* Manage Enquiries */}
              <Link
                to="/admin/contact-enquiries"
                className="quick-action-card"
              >
                <div className="quick-action-icon enquiries-icon">
                  <span>Mail</span>
                </div>

                <div>
                  <h3>Manage Enquiries</h3>
                  <p>View and respond to contact enquiries.</p>
                </div>

                <span className="quick-action-arrow">→</span>
              </Link>

              {/* Manage Job Openings */}
              <Link
                to="/admin/jobs"
                className="quick-action-card"
              >
                <div className="quick-action-icon candidates-icon">
                  <span>Jobs</span>
                </div>

                <div>
                  <h3>Manage Job Openings</h3>
                  <p>
                    Add new jobs, edit job details, and manage available
                    positions.
                  </p>
                </div>

                <span className="quick-action-arrow">→</span>
              </Link>
            </div>
          </section>

          {/* Recent Applications */}
          <section className="admin-dashboard-section recent-applications-section">
            <div className="admin-section-header">
              <div>
                <h2>Recent Applications</h2>
                <p>Latest candidate applications received.</p>
              </div>

              <Link
                to="/admin/candidates"
                className="dashboard-view-all"
              >
                View All →
              </Link>
            </div>

            {loading ? (
              <div className="admin-empty-state">
                <p>Loading recent applications...</p>
              </div>
            ) : error ? (
              <div className="admin-empty-state">
                <p>{error}</p>
              </div>
            ) : recentCandidates.length === 0 ? (
              <div className="admin-empty-state">
                <p>No candidate applications received yet.</p>
              </div>
            ) : (
              <div className="dashboard-table-wrapper">
                <table className="dashboard-recent-table">
                  <thead>
                    <tr>
                      <th>Candidate</th>
                      <th>Preferred Role</th>
                      <th>Experience</th>
                      <th>Applied Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {recentCandidates.map((candidate) => (
                      <tr key={candidate._id}>
                        <td>
                          <div className="dashboard-candidate-info">
                            <strong>{candidate.full_name}</strong>
                            <span>{candidate.email}</span>
                          </div>
                        </td>

                        <td>
                          {candidate.preferred_role || "Not specified"}
                        </td>

                        <td>{candidate.experience || "N/A"}</td>

                        <td>{formatDate(candidate.createdAt)}</td>

                        <td>
                          <span
                            className={`dashboard-status-badge ${getStatusClass(
                              candidate.application_status
                            )}`}
                          >
                            {candidate.application_status || "New"}
                          </span>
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
    </div>
  );
}

export default AdminDashboard;
