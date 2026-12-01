
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";
import API from "../Services/api";
import "./ContactEnquiries.css";

function ContactEnquiries() {
  const navigate = useNavigate();

  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedContact, setSelectedContact] = useState(null);

  // Reply states
  const [replyText, setReplyText] = useState("");
  const [sendingReply, setSendingReply] = useState(false);
  const [replyMessage, setReplyMessage] = useState("");
  const [replyError, setReplyError] = useState("");

  const token = localStorage.getItem("adminToken");
  const adminInfo = JSON.parse(localStorage.getItem("adminInfo") || "{}");

  // Fetch contact enquiries
  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const response = await API.get("/api/contact", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setContacts(response.data.contacts);
      } catch (err) {
        console.error("Failed to fetch contact enquiries:", err);

        if (err.response?.status === 401) {
          localStorage.removeItem("adminToken");
          localStorage.removeItem("adminInfo");
          navigate("/admin/login");
        } else {
          setError("Unable to load contact enquiries. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, [token, navigate]);

  // Search and filter enquiries
  const filteredContacts = contacts.filter((contact) => {
    const searchTerm = search.toLowerCase();

    const matchesSearch =
      contact.full_name?.toLowerCase().includes(searchTerm) ||
      contact.email?.toLowerCase().includes(searchTerm) ||
      contact.phone?.toLowerCase().includes(searchTerm) ||
      contact.service?.toLowerCase().includes(searchTerm) ||
      contact.company?.toLowerCase().includes(searchTerm);

    const matchesStatus =
      statusFilter === "All" ||
      (contact.enquiry_status || "New") === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Contact enquiry status counts
  const totalEnquiries = contacts.length;

  const newEnquiries = contacts.filter(
    (contact) => (contact.enquiry_status || "New") === "New"
  ).length;

  const readEnquiries = contacts.filter(
    (contact) => contact.enquiry_status === "Read"
  ).length;

  const repliedEnquiries = contacts.filter(
    (contact) => contact.enquiry_status === "Replied"
  ).length;

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminInfo");

    navigate("/admin/login");
  };

  // Delete contact enquiry
  const handleDelete = async (contactId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this contact enquiry? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      await API.delete(`/api/contact/${contactId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setContacts((previousContacts) =>
        previousContacts.filter((contact) => contact._id !== contactId)
      );

      if (selectedContact?._id === contactId) {
        setSelectedContact(null);
      }
    } catch (err) {
      console.error("Delete contact enquiry error:", err);

      alert(
        err.response?.data?.message ||
          "Failed to delete contact enquiry. Please try again."
      );
    }
  };

  // Update contact enquiry status
  const handleStatusChange = async (contactId, newStatus) => {
    try {
      const response = await API.patch(
        `/api/contact/${contactId}/status`,
        {
          enquiry_status: newStatus,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updatedContact = response.data.contact;

      setContacts((prevContacts) =>
        prevContacts.map((contact) =>
          contact._id === contactId
            ? {
                ...contact,
                enquiry_status: updatedContact.enquiry_status,
              }
            : contact
        )
      );

      if (selectedContact?._id === contactId) {
        setSelectedContact((previous) => ({
          ...previous,
          enquiry_status: updatedContact.enquiry_status,
        }));
      }
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Failed to update enquiry status."
      );
    }
  };

  // Send reply email
  const handleSendReply = async () => {
    if (!replyText.trim()) {
      setReplyError("Please write a reply message.");
      return;
    }

    if (!selectedContact) return;

    setSendingReply(true);
    setReplyError("");
    setReplyMessage("");

    try {
      const response = await API.post(
        `/api/contact/${selectedContact._id}/reply`,
        {
          reply: replyText,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updatedContact = response.data.contact;

      // Update enquiries list with complete updated contact
      setContacts((previousContacts) =>
        previousContacts.map((contact) =>
          contact._id === updatedContact._id
            ? updatedContact
            : contact
        )
      );

      // Update selected enquiry including reply history
      setSelectedContact(updatedContact);

      setReplyText("");
      setReplyMessage("Reply sent successfully!");
    } catch (err) {
      console.error("Send reply error:", err);

      setReplyError(
        err.response?.data?.message ||
          "Failed to send reply. Please try again."
      );
    } finally {
      setSendingReply(false);
    }
  };

  // Format date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Format date and time
  const formatDateTime = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <AdminSidebar
        activePage="contact-enquiries"
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <main className="admin-dashboard-main">
        <header className="admin-dashboard-header">
          <div>
            <h1>Contact Enquiries</h1>
            <p>Manage enquiries submitted through your website.</p>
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

        {/* Contact Enquiries Section */}
        <section className="admin-dashboard-section admin-contact-section">
          <div className="admin-section-header">
            <h2>All Enquiries ({contacts.length})</h2>
          </div>

          {/* Enquiry Count Cards */}
          <div className="contact-enquiry-stats">
            <div className="contact-enquiry-stat-card total">
              <span className="contact-enquiry-stat-label">
                Total Enquiries
              </span>
              <h3>{totalEnquiries}</h3>
            </div>

            <div className="contact-enquiry-stat-card new">
              <span className="contact-enquiry-stat-label">
                New Enquiries
              </span>
              <h3>{newEnquiries}</h3>
            </div>

            <div className="contact-enquiry-stat-card read">
              <span className="contact-enquiry-stat-label">
                Read Enquiries
              </span>
              <h3>{readEnquiries}</h3>
            </div>

            <div className="contact-enquiry-stat-card replied">
              <span className="contact-enquiry-stat-label">
                Replied Enquiries
              </span>
              <h3>{repliedEnquiries}</h3>
            </div>
          </div>

          {/* Search and Status Filter */}
          <div className="admin-contact-filters">
            <div className="admin-contact-search">
              <input
                type="text"
                placeholder="Search by name, email, phone, or service..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              className="admin-contact-status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="New">New</option>
              <option value="Read">Read</option>
              <option value="Replied">Replied</option>
            </select>
          </div>

          {/* Loading */}
          {loading && (
            <div className="admin-empty-state">
              <p>Loading enquiries...</p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="admin-empty-state">
              <p>{error}</p>
            </div>
          )}

          {/* No enquiries */}
          {!loading && !error && filteredContacts.length === 0 && (
            <div className="admin-empty-state">
              <p>
                {search || statusFilter !== "All"
                  ? "No enquiries found matching your search or filter."
                  : "No contact enquiries received yet."}
              </p>
            </div>
          )}

          {/* Enquiries Table */}
          {!loading && !error && filteredContacts.length > 0 && (
            <div className="admin-contact-table-wrapper">
              <table className="admin-contact-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Company</th>
                    <th>Service</th>
                    <th>Submitted Date</th>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredContacts.map((contact) => (
                    <tr key={contact._id}>
                      <td>
                        <div className="contact-name">
                          <strong>{contact.full_name}</strong>
                          <span>{contact.email}</span>
                        </div>
                      </td>

                      <td>{contact.phone}</td>

                      <td>{contact.company || "—"}</td>

                      <td>{contact.service}</td>

                      <td>{formatDate(contact.createdAt)}</td>

                      {/* Message */}
                      <td>
                        <button
                          className="contact-view-message-btn"
                          onClick={() => {
                            setSelectedContact(contact);
                            setReplyText("");
                            setReplyMessage("");
                            setReplyError("");
                          }}
                        >
                          View Message
                        </button>
                      </td>

                      {/* Status */}
                      <td>
                        <select
                          value={contact.enquiry_status || "New"}
                          onChange={(e) =>
                            handleStatusChange(contact._id, e.target.value)
                          }
                          className={`contact-status-select status-${(
                            contact.enquiry_status || "New"
                          ).toLowerCase()}`}
                        >
                          <option value="New">New</option>
                          <option value="Read">Read</option>
                          <option value="Replied">Replied</option>
                        </select>
                      </td>

                      {/* Actions */}
                      <td>
                        <button
                          className="contact-delete-btn"
                          onClick={() => handleDelete(contact._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {/* Message Modal */}
      {selectedContact && (
        <div
          className="contact-modal-overlay"
          onClick={() => setSelectedContact(null)}
        >
          <div
            className="contact-message-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="contact-modal-header">
              <h2>Contact Enquiry</h2>

              <button
                className="contact-modal-close"
                onClick={() => setSelectedContact(null)}
              >
                &times;
              </button>
            </div>

            <div className="contact-modal-details">
              <div>
                <strong>Name</strong>
                <p>{selectedContact.full_name}</p>
              </div>

              <div>
                <strong>Email</strong>
                <p>{selectedContact.email}</p>
              </div>

              <div>
                <strong>Phone</strong>
                <p>{selectedContact.phone}</p>
              </div>

              <div>
                <strong>Company</strong>
                <p>{selectedContact.company || "Not provided"}</p>
              </div>

              <div>
                <strong>Service</strong>
                <p>{selectedContact.service}</p>
              </div>

              <div>
                <strong>Submitted</strong>
                <p>{formatDate(selectedContact.createdAt)}</p>
              </div>

              <div className="contact-modal-message">
                <strong>Message</strong>
                <p>{selectedContact.message}</p>
              </div>
            </div>

            {/* Reply History */}
            <div className="contact-reply-history">
              <div className="contact-reply-history-header">
                <h3>Reply History</h3>
                <span>
                  {(selectedContact.replies || []).length}{" "}
                  {(selectedContact.replies || []).length === 1
                    ? "Reply"
                    : "Replies"}
                </span>
              </div>

              {selectedContact.replies?.length > 0 ? (
                <div className="contact-reply-history-list">
                  {[...selectedContact.replies]
                    .sort(
                      (a, b) =>
                        new Date(b.sent_at) - new Date(a.sent_at)
                    )
                    .map((reply) => (
                      <div
                        className="contact-reply-history-item"
                        key={reply._id || reply.sent_at}
                      >
                        <div className="contact-reply-history-meta">
                          <span className="contact-reply-history-date">
                            {formatDateTime(reply.sent_at)}
                          </span>
                        </div>

                        <div className="contact-reply-history-recipient">
                          <strong>To:</strong> {reply.sent_to}
                        </div>

                        <div className="contact-reply-history-message">
                          {reply.message}
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <div className="contact-reply-history-empty">
                  <p>No replies have been sent yet.</p>
                </div>
              )}
            </div>

            {/* Reply Section */}
            <div className="contact-reply-section">
              <h3>Reply to Enquiry</h3>

              <div className="contact-reply-recipient">
                <strong>To:</strong> {selectedContact.email}
              </div>

              <textarea
                className="contact-reply-textarea"
                placeholder="Write your reply to the customer..."
                value={replyText}
                onChange={(e) => {
                  setReplyText(e.target.value);
                  setReplyError("");
                  setReplyMessage("");
                }}
                rows={6}
                maxLength={5000}
                disabled={sendingReply}
              />

              <div className="contact-reply-character-count">
                {replyText.length}/5000 characters
              </div>

              {replyError && (
                <p className="contact-reply-error">{replyError}</p>
              )}

              {replyMessage && (
                <p className="contact-reply-success">{replyMessage}</p>
              )}

              <button
                className="contact-send-reply-btn"
                onClick={handleSendReply}
                disabled={sendingReply || !replyText.trim()}
              >
                {sendingReply ? "Sending..." : "Send Reply"}
              </button>
            </div>

            <button
              className="contact-modal-done-btn"
              onClick={() => setSelectedContact(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ContactEnquiries;
