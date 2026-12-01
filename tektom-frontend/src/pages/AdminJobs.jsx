
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";
import API from "../Services/api";
import "./AdminJobs.css";

const initialForm = {
  jobId: "",
  title: "",
  description: "",
  responsibilities: "",
  requirements: "",
  required_skills: "",
  experience: "Fresher",
  employment_type: "Full Time",
  location: "",
  openings: 1,
  application_deadline: "",
};

function AdminJobs() {
  const navigate = useNavigate();
  const token = localStorage.getItem("adminToken");
  const adminInfo = JSON.parse(localStorage.getItem("adminInfo") || "{}");

  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const authHeaders = {
    Authorization: `Bearer ${token}`,
  };

  // Fetch all job openings
  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/api/admin/jobs", {
        headers: authHeaders,
      });

      setJobs(response.data.jobs || []);
    } catch (err) {
      console.error("Failed to fetch jobs:", err);

      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminInfo");
        navigate("/admin/login");
      } else {
        setError(
          err.response?.data?.message || "Unable to load job openings."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Convert comma/newline separated text into arrays
  const convertToArray = (value) =>
    value
      .split(/\n|,/)
      .map((item) => item.trim())
      .filter(Boolean);

  // Reset form
  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setError("");
  };

  // Add or update job
  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    const jobData = {
      ...form,
      responsibilities: convertToArray(form.responsibilities),
      requirements: convertToArray(form.requirements),
      required_skills: convertToArray(form.required_skills),
      openings: Number(form.openings),
      application_deadline: form.application_deadline
        ? new Date(`${form.application_deadline}T23:59:59`).toISOString()
        : null,
    };

    try {
      if (editingId) {
        await API.put(`/api/admin/jobs/${editingId}`, jobData, {
          headers: authHeaders,
        });

        setSuccess("Job opening updated successfully!");
      } else {
        await API.post("/api/admin/jobs", jobData, {
          headers: authHeaders,
        });

        setSuccess("New job opening added successfully!");
      }

      resetForm();
      await fetchJobs();
    } catch (err) {
      console.error("Failed to save job:", err);

      setError(
        err.response?.data?.message ||
          "Unable to save job opening. Please check the details."
      );
    } finally {
      setSaving(false);
    }
  };

  // Edit job
  const handleEdit = (job) => {
    setEditingId(job._id);

    setForm({
      jobId: job.jobId || "",
      title: job.title || "",
      description: job.description || "",
      responsibilities: (job.responsibilities || []).join("\n"),
      requirements: (job.requirements || []).join("\n"),
      required_skills: (job.required_skills || []).join(", "),
      experience: job.experience || "Fresher",
      employment_type: job.employment_type || "Full Time",
      location: job.location || "",
      openings: job.openings || 1,
      application_deadline: job.application_deadline
        ? new Date(job.application_deadline).toISOString().split("T")[0]
        : "",
    });

    setSuccess("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Close or reopen job
  const handleStatusChange = async (job) => {
    const newStatus = job.status === "Open" ? "Closed" : "Open";

    try {
      setError("");
      setSuccess("");

      await API.patch(
        `/api/admin/jobs/${job._id}/status`,
        { status: newStatus },
        { headers: authHeaders }
      );

      setSuccess(`Job ${newStatus.toLowerCase()} successfully!`);
      await fetchJobs();
    } catch (err) {
      console.error("Failed to update job status:", err);

      setError(
        err.response?.data?.message || "Unable to update job status."
      );
    }
  };

  // Delete job
  const handleDelete = async (job) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${job.title}"?`
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await API.delete(`/api/admin/jobs/${job._id}`, {
        headers: authHeaders,
      });

      setSuccess("Job opening deleted successfully!");
      await fetchJobs();

      if (editingId === job._id) {
        resetForm();
      }
    } catch (err) {
      console.error("Failed to delete job:", err);

      setError(
        err.response?.data?.message ||
          "Unable to delete this job opening. It may have existing applications."
      );
    }
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "No deadline";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminInfo");
    navigate("/admin/login");
  };

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <AdminSidebar
        activePage="jobs"
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <main className="admin-dashboard-main admin-jobs-main">
        <header className="admin-dashboard-header">
          <div>
            <h1>Job Openings</h1>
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

        <div className="admin-jobs-content">
          {/* Page Heading */}
          <div className="admin-jobs-heading">
            <div>
              <h2>Manage Job Openings</h2>
              <p>
                Create and manage the job opportunities displayed on your
                Careers page.
              </p>
            </div>

            <Link to="/careers" target="_blank" className="view-careers-btn">
              View Careers Page ↗
            </Link>
          </div>

          {/* Messages */}
          {error && <div className="jobs-alert jobs-error">{error}</div>}
          {success && (
            <div className="jobs-alert jobs-success">{success}</div>
          )}

          {/* Add/Edit Form */}
          <section className="admin-job-form-section">
            <div className="admin-job-section-title">
              <div>
                <h3>{editingId ? "Edit Job Opening" : "Add New Job Opening"}</h3>
                <p>
                  {editingId
                    ? "Update the selected job details."
                    : "Fill in the details to publish a new job."}
                </p>
              </div>

              {editingId && (
                <button
                  type="button"
                  className="job-cancel-btn"
                  onClick={resetForm}
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="admin-job-form">
              <div className="job-form-grid">
                <div className="job-form-group">
                  <label htmlFor="jobId">Job ID *</label>
                  <input
                    id="jobId"
                    name="jobId"
                    value={form.jobId}
                    onChange={handleChange}
                    placeholder="Example: JOB-002"
                    required
                    disabled={Boolean(editingId)}
                  />
                </div>

                <div className="job-form-group">
                  <label htmlFor="title">Job Title *</label>
                  <input
                    id="title"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Example: MERN Stack Developer"
                    required
                  />
                </div>

                <div className="job-form-group">
                  <label htmlFor="experience">Experience *</label>
                  <select
                    id="experience"
                    name="experience"
                    value={form.experience}
                    onChange={handleChange}
                    required
                  >
                    <option value="Fresher">Fresher</option>
                    <option value="1-2 Years">1-2 Years</option>
                    <option value="2-4 Years">2-4 Years</option>
                    <option value="3-5 Years">3-5 Years</option>
                    <option value="5+ Years">5+ Years</option>
                  </select>
                </div>

                <div className="job-form-group">
                  <label htmlFor="employment_type">Employment Type *</label>
                  <select
                    id="employment_type"
                    name="employment_type"
                    value={form.employment_type}
                    onChange={handleChange}
                    required
                  >
                    <option value="Full Time">Full Time</option>
                    <option value="Part Time">Part Time</option>
                    <option value="Internship">Internship</option>
                    <option value="Contract">Contract</option>
                  </select>
                </div>

                <div className="job-form-group">
                  <label htmlFor="location">Location *</label>
                  <input
                    id="location"
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="Example: Kolkata, India"
                    required
                  />
                </div>

                <div className="job-form-group">
                  <label htmlFor="openings">Number of Openings *</label>
                  <input
                    id="openings"
                    name="openings"
                    type="number"
                    min="1"
                    value={form.openings}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="job-form-group">
                  <label htmlFor="application_deadline">
                    Application Deadline
                  </label>
                  <input
                    id="application_deadline"
                    name="application_deadline"
                    type="date"
                    value={form.application_deadline}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="job-form-group">
                <label htmlFor="description">Job Description *</label>
                <textarea
                  id="description"
                  name="description"
                  rows="4"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe the job role..."
                  required
                />
              </div>

              <div className="job-form-group">
                <label htmlFor="responsibilities">Responsibilities</label>
                <textarea
                  id="responsibilities"
                  name="responsibilities"
                  rows="4"
                  value={form.responsibilities}
                  onChange={handleChange}
                  placeholder={"Enter each responsibility on a new line.\nExample:\nDevelop web applications\nBuild REST APIs"}
                />
              </div>

              <div className="job-form-group">
                <label htmlFor="requirements">Requirements</label>
                <textarea
                  id="requirements"
                  name="requirements"
                  rows="4"
                  value={form.requirements}
                  onChange={handleChange}
                  placeholder={"Enter each requirement on a new line.\nExample:\nKnowledge of JavaScript\nUnderstanding of React"}
                />
              </div>

              <div className="job-form-group">
                <label htmlFor="required_skills">Required Skills</label>
                <textarea
                  id="required_skills"
                  name="required_skills"
                  rows="3"
                  value={form.required_skills}
                  onChange={handleChange}
                  placeholder="React.js, Node.js, MongoDB, JavaScript"
                />
              </div>

              <div className="job-form-actions">
                <button
                  type="submit"
                  className="job-submit-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Job Opening"
                      : "Publish Job Opening"}
                </button>

                <button
                  type="button"
                  className="job-reset-btn"
                  onClick={resetForm}
                >
                  Reset
                </button>
              </div>
            </form>
          </section>

          {/* Job List */}
          <section className="admin-job-list-section">
            <div className="admin-job-section-title">
              <div>
                <h3>All Job Openings</h3>
                <p>Manage the positions created for your company.</p>
              </div>

              <span className="job-total-count">
                {jobs.length} Total Jobs
              </span>
            </div>

            {loading ? (
              <div className="jobs-empty-state">Loading job openings...</div>
            ) : jobs.length === 0 ? (
              <div className="jobs-empty-state">
                <h3>No job openings found</h3>
                <p>Add your first job opening using the form above.</p>
              </div>
            ) : (
              <div className="admin-jobs-table-wrapper">
                <table className="admin-jobs-table">
                  <thead>
                    <tr>
                      <th>Job Details</th>
                      <th>Job ID</th>
                      <th>Location</th>
                      <th>Experience</th>
                      <th>Openings</th>
                      <th>Deadline</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {jobs.map((job) => (
                      <tr key={job._id}>
                        <td>
                          <strong>{job.title}</strong>
                          <span className="job-type-text">
                            {job.employment_type}
                          </span>
                        </td>

                        <td>{job.jobId}</td>
                        <td>{job.location}</td>
                        <td>{job.experience}</td>
                        <td>{job.openings}</td>
                        <td>{formatDate(job.application_deadline)}</td>

                        <td>
                          <span
                            className={`job-status-badge ${
                              job.status === "Open" ? "open" : "closed"
                            }`}
                          >
                            {job.status}
                          </span>
                        </td>

                        <td>
                          <div className="job-action-buttons">
                            <button
                              type="button"
                              className="job-edit-btn"
                              onClick={() => handleEdit(job)}
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              className="job-status-btn"
                              onClick={() => handleStatusChange(job)}
                            >
                              {job.status === "Open" ? "Close" : "Reopen"}
                            </button>

                            <button
                              type="button"
                              className="job-delete-btn"
                              onClick={() => handleDelete(job)}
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
    </div>
  );
}

export default AdminJobs;
