
import { Link } from "react-router-dom";

function AdminSidebar({ activePage, onLogout }) {
  const navItems = [
    {
      label: "Dashboard",
      path: "/admin/dashboard",
      key: "dashboard",
    },
    {
      label: "Candidates",
      path: "/admin/candidates",
      key: "candidates",
    },
    {
      label: "Contact Enquiries",
      path: "/admin/contact-enquiries",
      key: "contact-enquiries",
    },
    {
      label: "Users",
      path: "/admin/users",
      key: "users",
    },
    {
      label: "Job Openings",
      path: "/admin/jobs",
      key: "jobs",
    },
  ];

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-brand">
        <h2>Tektom</h2>
        <span>Admin Panel</span>
      </div>

      <nav className="admin-sidebar-nav">
        {navItems.map((item) => (
          <Link
            key={item.key}
            to={item.path}
            className={activePage === item.key ? "active" : ""}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <button className="admin-logout-btn" onClick={onLogout}>
        Logout
      </button>
    </aside>
  );
}

export default AdminSidebar;
