import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../Services/api";
import "./AdminCandidates.css";
import AdminSidebar from "../components/AdminSidebar";

function AdminCandidates() {
  const navigate = useNavigate();

  const [candidates, setCandidates] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusError, setStatusError] = useState("");

  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const token = localStorage.getItem("adminToken");
  const adminInfo = JSON.parse(localStorage.getItem("adminInfo") || "{}");

  const statuses = [
    "New",
    "Under Review",
    "Shortlisted",
    "Rejected",
    "Selected",
  ];

  // Fetch candidates
  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const response = await API.get("/api/candidates", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setCandidates(response.data.candidates);
      } catch (err) {
        console.error("Failed to fetch candidates:", err);

        if (err.response?.status === 401) {
          localStorage.removeItem("adminToken");
          localStorage.removeItem("adminInfo");
          navigate("/admin/login");
        } else {
          setError("Unable to load candidates. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCandidates();
  }, [token, navigate]);

  // Get candidate skills as searchable text
  const getSkillsText = (skills) => {
    if (Array.isArray(skills)) {
      return skills.join(", ");
    }

    return skills || "";
  };

  // Statistics
  const totalCandidates = candidates.length;

  const getStatusCount = (status) =>
    candidates.filter(
      (candidate) => candidate.application_status === status
    ).length;

  // Search and status filtering
  const filteredCandidates = candidates.filter((candidate) => {
    const searchTerm = search.toLowerCase();

    const matchesSearch =
      candidate.full_name?.toLowerCase().includes(searchTerm) ||
      candidate.email?.toLowerCase().includes(searchTerm) ||
      candidate.phone?.toLowerCase().includes(searchTerm) ||
      candidate.preferred_role?.toLowerCase().includes(searchTerm) ||
      candidate.location?.toLowerCase().includes(searchTerm) ||
      getSkillsText(candidate.skills).toLowerCase().includes(searchTerm);

    const matchesStatus =
      statusFilter === "All" ||
      (candidate.application_status || "New") === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Update application status
  const handleStatusChange = async (candidateId, newStatus) => {
    setStatusError("");
    setUpdatingId(candidateId);

    try {
      const response = await API.patch(
        `/api/candidates/${candidateId}/status`,
        {
          application_status: newStatus,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setCandidates((previousCandidates) =>
        previousCandidates.map((candidate) =>
          candidate._id === candidateId
            ? response.data.candidate
            : candidate
        )
      );

      // Update modal data if the same candidate is open
      setSelectedCandidate((previous) =>
        previous?._id === candidateId
          ? response.data.candidate
          : previous
      );
    } catch (err) {
      console.error("Status update failed:", err);

      if (err.response?.status === 401) {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminInfo");
        navigate("/admin/login");
      } else {
        setStatusError(
          err.response?.data?.message ||
            "Failed to update application status."
        );
      }
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete candidate application
  const handleDelete = async (candidateId, candidateName) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the application of ${candidateName}?\n\nThis will also delete the uploaded resume. This action cannot be undone.`
    );

    if (!confirmed) return;

    setDeletingId(candidateId);

    try {
      await API.delete(`/api/candidates/${candidateId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCandidates((previousCandidates) =>
        previousCandidates.filter(
          (candidate) => candidate._id !== candidateId
        )
      );

      if (selectedCandidate?._id === candidateId) {
        setSelectedCandidate(null);
      }
    } catch (err) {
      console.error("Delete candidate error:", err);

      if (err.response?.status === 401) {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminInfo");
        navigate("/admin/login");
      } else {
        alert(
          err.response?.data?.message ||
            "Failed to delete candidate. Please try again."
        );
      }
    } finally {
      setDeletingId(null);
    }
  };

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

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <AdminSidebar
        activePage="candidates"
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <main className="admin-dashboard-main">
        <header className="admin-dashboard-header">
          <div>
            <h1>Candidates</h1>
            <p>Manage job applications submitted to Tektom Dynamics.</p>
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

        {/* Candidates Section */}
        <section className="admin-dashboard-section admin-candidates-section">
          <div className="admin-section-header">
            <h2>All Applications ({candidates.length})</h2>
          </div>

          {/* Statistics Cards */}
          <div className="candidate-stats-grid">
            <div className="candidate-stat-card">
              <span>Total Applications</span>
              <h3>{totalCandidates}</h3>
            </div>

            <div className="candidate-stat-card">
              <span>New</span>
              <h3>{getStatusCount("New")}</h3>
            </div>

            <div className="candidate-stat-card">
              <span>Under Review</span>
              <h3>{getStatusCount("Under Review")}</h3>
            </div>

            <div className="candidate-stat-card">
              <span>Shortlisted</span>
              <h3>{getStatusCount("Shortlisted")}</h3>
            </div>

            <div className="candidate-stat-card">
              <span>Rejected</span>
              <h3>{getStatusCount("Rejected")}</h3>
            </div>

            <div className="candidate-stat-card">
              <span>Selected</span>
              <h3>{getStatusCount("Selected")}</h3>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="candidate-toolbar">
            <div className="admin-candidates-search">
              <input
                type="text"
                placeholder="Search by name, email, phone, role, location, or skills..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="candidate-status-filter">
              <label htmlFor="candidate-status-filter">
                Filter by status
              </label>

              <select
                id="candidate-status-filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Applications</option>

                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Status Update Error */}
          {statusError && (
            <div className="admin-empty-state">
              <p>{statusError}</p>
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="admin-empty-state">
              <p>Loading candidates...</p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="admin-empty-state">
              <p>{error}</p>
            </div>
          )}

          {/* No Candidates */}
          {!loading && !error && filteredCandidates.length === 0 && (
            <div className="admin-empty-state">
              <p>
                {search || statusFilter !== "All"
                  ? "No candidates found matching your search or filter."
                  : "No candidate applications received yet."}
              </p>
            </div>
          )}

          {/* Candidates Table */}
          {!loading && !error && filteredCandidates.length > 0 && (
            <div className="admin-candidates-table-wrapper">
              <table className="admin-candidates-table">
                <thead>
                  <tr>
                    <th>Candidate</th>
                    <th>Phone</th>
                    <th>Experience</th>
                    <th>Preferred Role</th>
                    <th>Status</th>
                    <th>Applied Date</th>
                    <th>Resume</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCandidates.map((candidate) => (
                    <tr key={candidate._id}>
                      {/* Candidate Details */}
                      <td>
                        <div className="candidate-name">
                          <strong>{candidate.full_name}</strong>
                          <span>{candidate.email}</span>
                        </div>
                      </td>

                      {/* Phone */}
                      <td>{candidate.phone || "N/A"}</td>

                      {/* Experience */}
                      <td>{candidate.experience || "N/A"}</td>

                      {/* Preferred Role */}
                      <td>
                        {candidate.preferred_role || "Not specified"}
                      </td>

                      {/* Status Dropdown */}
                      <td>
                        <select
                          value={candidate.application_status || "New"}
                          onChange={(e) =>
                            handleStatusChange(
                              candidate._id,
                              e.target.value
                            )
                          }
                          disabled={updatingId === candidate._id}
                          className={`candidate-status-select ${getStatusClass(
                            candidate.application_status
                          )}`}
                        >
                          {statuses.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>

                        {updatingId === candidate._id && (
                          <small className="status-updating">
                            Updating...
                          </small>
                        )}
                      </td>

                      {/* Applied Date */}
                      <td>{formatDate(candidate.createdAt)}</td>

                      {/* Resume */}
                      <td>
                        {candidate.resume?.url ? (
                          <a
                            href={candidate.resume.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="candidate-resume-link"
                          >
                            View Resume
                          </a>
                        ) : (
                          "No Resume"
                        )}
                      </td>

                      {/* Actions */}
                      <td>
                        <div className="candidate-actions">
                          <button
                            className="candidate-view-btn"
                            onClick={() =>
                              setSelectedCandidate(candidate)
                            }
                          >
                            View
                          </button>

                          <button
                            className="candidate-delete-btn"
                            onClick={() =>
                              handleDelete(
                                candidate._id,
                                candidate.full_name
                              )
                            }
                            disabled={deletingId === candidate._id}
                          >
                            {deletingId === candidate._id
                              ? "Deleting..."
                              : "Delete"}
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
      </main>

      {/* View Application Modal */}
      {selectedCandidate && (
        <div
          className="candidate-modal-overlay"
          onClick={() => setSelectedCandidate(null)}
        >
          <div
            className="candidate-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="candidate-modal-header">
              <div>
                <h2>Application Details</h2>
                <p>Complete candidate information</p>
              </div>

              <button
                className="candidate-modal-close"
                onClick={() => setSelectedCandidate(null)}
              >
                &times;
              </button>
            </div>

            <div className="candidate-modal-body">
              <div className="candidate-modal-grid">
                <div className="candidate-modal-field">
                  <span>Full Name</span>
                  <strong>{selectedCandidate.full_name || "N/A"}</strong>
                </div>

                <div className="candidate-modal-field">
                  <span>Email Address</span>
                  <strong>{selectedCandidate.email || "N/A"}</strong>
                </div>

                <div className="candidate-modal-field">
                  <span>Phone Number</span>
                  <strong>{selectedCandidate.phone || "N/A"}</strong>
                </div>

                <div className="candidate-modal-field">
                  <span>Location</span>
                  <strong>{selectedCandidate.location || "N/A"}</strong>
                </div>

                <div className="candidate-modal-field">
                  <span>Experience</span>
                  <strong>{selectedCandidate.experience || "N/A"}</strong>
                </div>

                <div className="candidate-modal-field">
                  <span>Preferred Role</span>
                  <strong>
                    {selectedCandidate.preferred_role || "N/A"}
                  </strong>
                </div>

                <div className="candidate-modal-field">
                  <span>Application Status</span>
                  <span
                    className={`candidate-status ${getStatusClass(
                      selectedCandidate.application_status
                    )}`}
                  >
                    {selectedCandidate.application_status || "New"}
                  </span>
                </div>

                <div className="candidate-modal-field">
                  <span>Applied Date</span>
                  <strong>
                    {formatDate(selectedCandidate.createdAt)}
                  </strong>
                </div>

                <div className="candidate-modal-field candidate-modal-full">
                  <span>Skills</span>
                  <strong>
                    {getSkillsText(selectedCandidate.skills) || "N/A"}
                  </strong>
                </div>

                <div className="candidate-modal-field candidate-modal-full">
                  <span>Resume</span>

                  {selectedCandidate.resume?.url ? (
                    <a
                      href={selectedCandidate.resume.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="candidate-modal-resume"
                    >
                      View / Download Resume
                      {selectedCandidate.resume.original_filename
                        ? ` - ${selectedCandidate.resume.original_filename}`
                        : ""}
                    </a>
                  ) : (
                    <strong>No resume uploaded</strong>
                  )}
                </div>

                <div className="candidate-modal-field candidate-modal-full">
                  <span>Consent</span>
                  <strong>
                    {selectedCandidate.consent
                      ? "Candidate provided consent"
                      : "Consent not provided"}
                  </strong>
                </div>
              </div>
            </div>

            <div className="candidate-modal-footer">
              <button
                className="candidate-modal-done-btn"
                onClick={() => setSelectedCandidate(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminCandidates;