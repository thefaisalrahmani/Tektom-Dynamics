
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

function UserDashboard() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeSection, setActiveSection] = useState("dashboard");

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo") || "{}"
  );

  // Fetch candidate applications
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem("userToken");

        const response = await API.get(
          "/api/candidates/my-applications",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setApplications(response.data.applications || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load your applications."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  // Automatically update active sidebar item while scrolling
  useEffect(() => {
    const sectionIds = [
      "dashboard",
      "applications",
      "profile",
    ];

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        threshold: [0.2, 0.4, 0.6],
        rootMargin: "-80px 0px -30% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Navigate to dashboard sections
  const scrollToSection = (section) => {
    setActiveSection(section);

    document.getElementById(section)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userInfo");

    // Keep the website Header in sync with the logged-out state.
    window.dispatchEvent(new Event("userAuthChanged"));

    // Return the user to the public website after logout.
    navigate("/");
  };

  // Application status colors
  const getStatusColor = (status) => {
    switch (status) {
      case "Shortlisted":
      case "Selected":
        return "#15803d";
      case "Rejected":
        return "#dc2626";
      case "Under Review":
        return "#d97706";
      default:
        return "#2563eb";
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const statusCount = (status) =>
    applications.filter(
      (application) => application.application_status === status
    ).length;

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "⌂" },
    {
      id: "applications",
      label: "My Applications",
      icon: "▤",
    },
    { id: "profile", label: "My Profile", icon: "◉" },
  ];

  return (
    <div className="candidate-portal">
      <style>{`
        * {
          box-sizing: border-box;
        }

        .candidate-portal {
          display: flex;
          min-height: 100vh;
          background: #f3f6fb;
          color: #1e293b;
          font-family: Arial, sans-serif;
        }

        .candidate-sidebar {
          width: 255px;
          background: #182633;
          color: #fff;
          padding: 18px 14px;
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
          position: fixed;
          top: 0;
          bottom: 0;
          left: 0;
          z-index: 10;
        }

        .candidate-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 9px 28px;
          border-bottom: 1px solid #344454;
        }

        .brand-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: grid;
          place-items: center;
          background: #2563eb;
          font-size: 25px;
          font-weight: bold;
        }

        .brand-name {
          font-size: 20px;
          font-weight: 700;
        }

        .brand-subtitle {
          color: #9caec0;
          font-size: 12px;
          margin-top: 4px;
        }

        .candidate-user {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 25px 9px;
        }

        .user-avatar {
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: #2563eb;
          color: white;
          display: grid;
          place-items: center;
          font-size: 19px;
          font-weight: bold;
          flex-shrink: 0;
        }

        .sidebar-label {
          color: #8294a8;
          font-size: 11px;
          font-weight: bold;
          letter-spacing: 1.5px;
          margin: 16px 10px;
        }

        .candidate-nav {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .candidate-nav button {
          width: 100%;
          border: none;
          background: transparent;
          color: #bdc8d5;
          padding: 16px 13px;
          display: flex;
          align-items: center;
          gap: 13px;
          text-align: left;
          border-radius: 9px;
          cursor: pointer;
          font-size: 14px;
          transition: 0.2s;
        }

        .candidate-nav button:hover {
          background: #26394b;
          color: white;
        }

        .candidate-nav button.active {
          background: #2563eb;
          color: white;
        }

        .nav-icon {
          font-size: 19px;
          width: 22px;
        }

        .nav-count {
          margin-left: auto;
          background: #34485e;
          border-radius: 20px;
          padding: 3px 9px;
          font-size: 11px;
        }

        .sidebar-bottom {
          margin-top: auto;
        }

        .help-card {
          background: #263b50;
          padding: 16px;
          border-radius: 10px;
          margin-bottom: 18px;
          font-size: 12px;
          line-height: 1.7;
          color: #b8c6d6;
        }

        .help-card strong {
          color: white;
          font-size: 14px;
        }

        .help-card a {
          display: inline-block;
          margin-top: 10px;
          color: #72a5ff;
          text-decoration: none;
          font-weight: bold;
        }

        .back-to-website {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          padding: 12px;
          margin-bottom: 10px;
          color: #cbd5e1;
          text-decoration: none;
          border: 1px solid #47596b;
          border-radius: 8px;
          font-size: 13px;
          transition: 0.2s;
        }

        .back-to-website:hover {
          background: #26394b;
          color: #fff;
        }

        .back-to-website > span:first-child {
          font-size: 18px;
          line-height: 1;
        }

        .logout-button {
          width: 100%;
          padding: 12px;
          border: 1px solid #47596b;
          background: transparent;
          color: #e2e8f0;
          border-radius: 8px;
          cursor: pointer;
          text-align: left;
        }

        .logout-button:hover {
          background: #26394b;
        }

        .candidate-main {
          width: calc(100% - 255px);
          margin-left: 255px;
          padding: 25px 36px;
          min-width: 0;
        }

        .top-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #e1e7ef;
          padding-bottom: 20px;
          margin-bottom: 30px;
        }

        .top-header small {
          color: #71839c;
          font-size: 11px;
          letter-spacing: 1.5px;
          font-weight: bold;
        }

        .top-header h2 {
          margin: 7px 0 0;
          font-size: 22px;
        }

        .top-user {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .top-user .user-avatar {
          width: 44px;
          height: 44px;
        }

        .welcome-banner {
          background: linear-gradient(110deg, #1c427e, #2563eb);
          border-radius: 14px;
          padding: 32px;
          color: white;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 32px;
        }

        .welcome-banner small {
          letter-spacing: 2px;
          font-weight: bold;
          color: #c9dcff;
        }

        .welcome-banner h1 {
          margin: 15px 0 10px;
          font-size: 28px;
        }

        .welcome-banner p {
          margin: 0;
          color: #e0eaff;
          font-size: 14px;
        }

        .explore-button {
          background: white;
          color: #1d4ed8;
          padding: 14px 20px;
          border-radius: 8px;
          border: none;
          font-weight: bold;
          cursor: pointer;
          white-space: nowrap;
        }

        .section-heading {
          margin: 30px 0 20px;
          scroll-margin-top: 25px;
        }

        .section-heading h2 {
          font-size: 19px;
          margin: 0 0 8px;
        }

        .section-heading p {
          color: #71839c;
          font-size: 13px;
          margin: 0;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 16px;
        }

        .stat-card {
          background: white;
          border: 1px solid #e1e8f0;
          border-top: 3px solid #2563eb;
          border-radius: 11px;
          padding: 22px 20px;
          box-shadow: 0 3px 10px rgba(15, 23, 42, 0.03);
        }

        .stat-card:nth-child(2) { border-top-color: #0891b2; }
        .stat-card:nth-child(3) { border-top-color: #f97316; }
        .stat-card:nth-child(4) { border-top-color: #9333ea; }
        .stat-card:nth-child(5) { border-top-color: #16a34a; }

        .stat-card span {
          color: #71839c;
          font-size: 12px;
          font-weight: bold;
        }

        .stat-card h2 {
          margin: 16px 0 7px;
          font-size: 29px;
        }

        .stat-card small {
          color: #94a3b8;
          font-size: 11px;
        }

        .application-card,
        .profile-card {
          background: white;
          border: 1px solid #e0e7ef;
          border-radius: 12px;
          padding: 24px;
          margin-bottom: 20px;
          box-shadow: 0 3px 10px rgba(15, 23, 42, 0.03);
        }

        .application-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
        }

        .job-title {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .job-icon {
          width: 46px;
          height: 46px;
          background: #eaf1ff;
          color: #2563eb;
          border-radius: 10px;
          display: grid;
          place-items: center;
          font-size: 22px;
          font-weight: bold;
        }

        .job-title h3 {
          font-size: 17px;
          margin: 0 0 8px;
        }

        .job-title small {
          color: #94a3b8;
        }

        .status-badge {
          padding: 9px 14px;
          border-radius: 22px;
          font-size: 12px;
          font-weight: bold;
        }

        .application-details {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 20px;
          border-top: 1px solid #edf0f5;
          border-bottom: 1px solid #edf0f5;
          padding: 22px 0;
          margin: 22px 0;
        }

        .detail-item small,
        .profile-item small {
          color: #94a3b8;
          font-size: 10px;
          font-weight: bold;
          letter-spacing: 0.8px;
          display: block;
          margin-bottom: 12px;
        }

        .detail-item strong,
        .profile-item strong {
          font-size: 12px;
          color: #334155;
          overflow-wrap: anywhere;
        }

        .skills-block {
          margin: 20px 0;
        }

        .skills-block small {
          display: block;
          color: #94a3b8;
          font-weight: bold;
          font-size: 10px;
          margin-bottom: 9px;
        }

        .resume-link {
          color: #2563eb;
          text-decoration: none;
          font-size: 13px;
          font-weight: bold;
        }

        .resume-link:hover {
          text-decoration: underline;
        }

        .recruitment-message {
          background: #eff6ff;
          border-left: 4px solid #2563eb;
          padding: 17px;
          margin: 22px 0;
          border-radius: 7px;
          font-size: 13px;
          line-height: 1.7;
          color: #475569;
        }

        .recruitment-message strong {
          color: #1d4ed8;
        }

        .timeline {
          margin-top: 22px;
        }

        .timeline-item {
          display: flex;
          gap: 15px;
          margin-bottom: 22px;
        }

        .timeline-dot {
          width: 11px;
          height: 11px;
          border-radius: 50%;
          flex-shrink: 0;
          margin-top: 4px;
        }

        .timeline-content {
          flex: 1;
        }

        .timeline-content strong {
          font-size: 13px;
        }

        .timeline-content p {
          font-size: 12px;
          color: #71839c;
          margin: 8px 0;
          line-height: 1.6;
        }

        .timeline-content small {
          color: #94a3b8;
          font-size: 10px;
        }

        .profile-card {
          display: grid;
          grid-template-columns: 75px 1fr 1fr;
          gap: 25px;
          align-items: center;
        }

        .profile-avatar {
          width: 68px;
          height: 68px;
          background: #eaf1ff;
          color: #2563eb;
          border-radius: 50%;
          display: grid;
          place-items: center;
          font-size: 25px;
          font-weight: bold;
        }

        .profile-item {
          margin: 12px 0 25px;
        }

        .active-text {
          color: #15803d !important;
        }

        .empty-state {
          background: white;
          border: 1px solid #e1e8f0;
          border-radius: 12px;
          padding: 35px;
          text-align: center;
        }

        .empty-state button {
          background: #2563eb;
          color: white;
          border: none;
          border-radius: 7px;
          padding: 12px 18px;
          cursor: pointer;
        }

        .candidate-footer {
          border-top: 1px solid #e1e7ef;
          margin-top: 45px;
          padding: 22px 0;
          display: flex;
          justify-content: space-between;
          color: #94a3b8;
          font-size: 11px;
        }

        .loading-message {
          padding: 25px;
          text-align: center;
          color: #71839c;
        }

        @media (max-width: 1100px) {
          .stats-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .application-details {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 750px) {
          .candidate-sidebar {
            width: 75px;
            padding: 15px 8px;
          }

          .candidate-brand {
            justify-content: center;
            padding: 0 0 20px;
          }

          .brand-text,
          .candidate-user > div:last-child,
          .sidebar-label,
          .candidate-nav button .nav-label,
          .nav-count,
          .help-card {
            display: none;
          }

          .candidate-user {
            justify-content: center;
            padding: 20px 0;
          }

          .candidate-nav button {
            justify-content: center;
            padding: 15px 5px;
          }

          .candidate-nav button .nav-icon {
            text-align: center;
          }

          .back-to-website {
            justify-content: center;
            padding: 12px 5px;
          }

          .back-to-website-label {
            display: none;
          }

          .logout-button {
            text-align: center;
            font-size: 0;
          }

          .logout-button::after {
            content: "↪";
            font-size: 20px;
          }

          .candidate-main {
            width: calc(100% - 75px);
            margin-left: 75px;
            padding: 20px 15px;
          }

          .stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .application-details {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .welcome-banner {
            align-items: flex-start;
            flex-direction: column;
            padding: 24px;
          }

          .profile-card {
            grid-template-columns: 1fr 1fr;
          }

          .profile-avatar {
            grid-column: 1 / -1;
          }
        }

        @media (max-width: 450px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }

          .application-details {
            grid-template-columns: 1fr 1fr;
          }

          .candidate-main {
            padding: 15px 10px;
          }

          .top-user > div:last-child {
            display: none;
          }

          .application-card {
            padding: 16px;
          }

          .candidate-footer {
            flex-direction: column;
            gap: 8px;
          }
        }
      `}</style>

      {/* Sidebar */}
      <aside className="candidate-sidebar">
        <div className="candidate-brand">
          <div className="brand-icon">T</div>
          <div className="brand-text">
            <div className="brand-name">Tektom</div>
            <div className="brand-subtitle">Dynamics</div>
          </div>
        </div>

        <div className="candidate-user">
          <div className="user-avatar">
            {(userInfo.name || "U").charAt(0).toUpperCase()}
          </div>
          <div>
            <strong>{userInfo.name || "User"}</strong>
            <div className="brand-subtitle">Candidate Account</div>
          </div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="candidate-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={
                activeSection === item.id ? "active" : ""
              }
              onClick={() => scrollToSection(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>

              {item.id === "applications" &&
                applications.length > 0 && (
                  <span className="nav-count">
                    {applications.length}
                  </span>
                )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <Link
            to="/"
            className="back-to-website"
            aria-label="Return to the Tektom Dynamics website"
          >
            <span aria-hidden="true">←</span>
            <span className="back-to-website-label">Back to Website</span>
          </Link>

          <div className="help-card">
            <strong>Need help?</strong>
            <br />
            Contact our recruitment team for assistance.
            <br />
            <a href="/contact">Contact Us →</a>
          </div>

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            ↪ Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="candidate-main">
        <header className="top-header">
          <div>
            <small>CANDIDATE PORTAL</small>
            <h2>My Dashboard</h2>
          </div>

          <div className="top-user">
            <div className="user-avatar">
              {(userInfo.name || "U").charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>{userInfo.name || "User"}</strong>
              <div className="brand-subtitle">Candidate</div>
            </div>
          </div>
        </header>

        {/* Dashboard Section */}
        <section id="dashboard">
          <div className="welcome-banner">
            <div>
              <small>WELCOME BACK</small>
              <h1>Hello, {userInfo.name || "User"}!</h1>
              <p>
                Track your job applications and stay updated with
                your recruitment progress.
              </p>
            </div>

            <button
              className="explore-button"
              onClick={() => navigate("/careers")}
            >
              Explore Opportunities →
            </button>
          </div>

          <div className="section-heading">
            <h2>Application Overview</h2>
            <p>Here's a summary of your job applications.</p>
          </div>

          {loading ? (
            <div className="loading-message">
              Loading application overview...
            </div>
          ) : error ? (
            <p style={{ color: "#dc2626" }}>{error}</p>
          ) : (
            <div className="stats-grid">
              <div className="stat-card">
                <span>Total Applications</span>
                <h2>{applications.length}</h2>
                <small>All submitted applications</small>
              </div>

              <div className="stat-card">
                <span>New Applications</span>
                <h2>{statusCount("New")}</h2>
                <small>Recently submitted</small>
              </div>

              <div className="stat-card">
                <span>Under Review</span>
                <h2>{statusCount("Under Review")}</h2>
                <small>Currently being reviewed</small>
              </div>

              <div className="stat-card">
                <span>Shortlisted</span>
                <h2>{statusCount("Shortlisted")}</h2>
                <small>Applications shortlisted</small>
              </div>

              <div className="stat-card">
                <span>Selected</span>
                <h2>{statusCount("Selected")}</h2>
                <small>Successfully selected</small>
              </div>
            </div>
          )}
        </section>

        {/* Applications Section */}
        <section id="applications">
          <div className="section-heading">
            <h2>My Applications</h2>
            <p>View and track the progress of your applications.</p>
          </div>

          {loading ? (
            <div className="loading-message">
              Loading your applications...
            </div>
          ) : error ? (
            <p style={{ color: "#dc2626" }}>{error}</p>
          ) : applications.length === 0 ? (
            <div className="empty-state">
              <h3>No applications yet</h3>
              <p>
                You haven't submitted any job applications.
              </p>
              <button onClick={() => navigate("/careers")}>
                Explore Careers
              </button>
            </div>
          ) : (
            applications.map((application) => (
              <article
                className="application-card"
                key={application._id}
              >
                <div className="application-top">
                  <div className="job-title">
                    <div className="job-icon">T</div>
                    <div>
                      <h3>
                        {application.jobId?.title ||
                          application.preferred_role ||
                          "General Application"}
                      </h3>
                      <small>
                        Job ID:{" "}
                        {application.jobId?.jobId || "General"}
                      </small>
                    </div>
                  </div>

                  <span
                    className="status-badge"
                    style={{
                      color: getStatusColor(
                        application.application_status
                      ),
                      background:
                        application.application_status === "Shortlisted" ||
                        application.application_status === "Selected"
                          ? "#e4f8ed"
                          : application.application_status === "Rejected"
                          ? "#fee2e2"
                          : "#eff6ff",
                    }}
                  >
                    {application.application_status}
                  </span>
                </div>

                <div className="application-details">
                  <div className="detail-item">
                    <small>APPLICATION TYPE</small>
                    <strong>
                      {application.application_type === "job"
                        ? "Specific Job"
                        : "General Application"}
                    </strong>
                  </div>

                  <div className="detail-item">
                    <small>APPLIED ON</small>
                    <strong>
                      {formatDate(application.createdAt)}
                    </strong>
                  </div>

                  <div className="detail-item">
                    <small>EXPERIENCE</small>
                    <strong>{application.experience}</strong>
                  </div>

                  <div className="detail-item">
                    <small>LOCATION</small>
                    <strong>{application.location}</strong>
                  </div>

                  <div className="detail-item">
                    <small>EMPLOYMENT TYPE</small>
                    <strong>
                      {application.jobId?.employment_type || "N/A"}
                    </strong>
                  </div>
                </div>

                <div className="skills-block">
                  <small>SKILLS</small>
                  <span>{application.skills}</span>
                </div>

                {application.resume?.url && (
                  <p>
                    <a
                      className="resume-link"
                      href={application.resume.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      ↗ View Submitted Resume
                    </a>
                  </p>
                )}

                {application.candidate_message && (
                  <div className="recruitment-message">
                    <strong>
                      ✉ Message from Recruitment Team
                    </strong>
                    <p>{application.candidate_message}</p>
                  </div>
                )}

                <hr
                  style={{
                    border: 0,
                    borderTop: "1px solid #edf0f5",
                    margin: "22px 0",
                  }}
                />

                <h4>Application Status History</h4>

                <div className="timeline">
                  {application.status_history?.length > 0 ? (
                    application.status_history.map(
                      (history, index) => (
                        <div
                          className="timeline-item"
                          key={history._id || index}
                        >
                          <div
                            className="timeline-dot"
                            style={{
                              background:
                                getStatusColor(history.status),
                            }}
                          />

                          <div className="timeline-content">
                            <strong>{history.status}</strong>
                            <p>{history.message}</p>
                            <small>
                              {formatDate(history.changedAt)}
                            </small>
                          </div>
                        </div>
                      )
                    )
                  ) : (
                    <p>No status updates yet.</p>
                  )}
                </div>
              </article>
            ))
          )}
        </section>

        {/* Profile Section */}
        <section id="profile">
          <div className="section-heading">
            <h2>My Profile</h2>
            <p>Your registered account information.</p>
          </div>

          <div className="profile-card">
            <div className="profile-avatar">
              {(userInfo.name || "U").charAt(0).toUpperCase()}
            </div>

            <div>
              <div className="profile-item">
                <small>FULL NAME</small>
                <strong>{userInfo.name || "N/A"}</strong>
              </div>

              <div className="profile-item">
                <small>ACCOUNT TYPE</small>
                <strong>Candidate Account</strong>
              </div>
            </div>

            <div>
              <div className="profile-item">
                <small>EMAIL ADDRESS</small>
                <strong>{userInfo.email || "N/A"}</strong>
              </div>

              <div className="profile-item">
                <small>ACCOUNT STATUS</small>
                <strong className="active-text">Active</strong>
              </div>
            </div>
          </div>
        </section>

        <footer className="candidate-footer">
          <span>© 2026 Tektom Dynamics. All rights reserved.</span>
          <span>Candidate Portal</span>
        </footer>
      </main>
    </div>
  );
}

export default UserDashboard;
