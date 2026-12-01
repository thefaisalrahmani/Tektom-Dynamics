import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from "../Services/api";

const enquiryTypes = [
  'Recruitment & Talent Acquisition',
  'Permanent Staffing',
  'Contract Staffing',
  'Third-Party Payroll',
  'IT Consulting',
  'Technology & Digital Solutions',
  'Job Seeker Enquiry',
  'Other',
];

const serviceSlugMap = {
  recruitment: 'Recruitment & Talent Acquisition',
  'permanent-staffing': 'Permanent Staffing',
  'contract-staffing': 'Contract Staffing',
  'third-party-payroll': 'Third-Party Payroll',
  'it-consulting': 'IT Consulting',
  'technology-solutions': 'Technology & Digital Solutions',
};

const guidanceCards = [
  {
    icon: '◎',
    title: 'Hiring requirements',
    description:
      'You need to hire for one or more roles, including permanent, full-time or senior positions.',
    choose:
      'Choose: Recruitment & Talent Acquisition or Permanent Staffing',
    link: 'Send a hiring enquiry',
    enquiry: 'Recruitment & Talent Acquisition',
  },
  {
    icon: '▤',
    title: 'Staffing and payroll support',
    description:
      'You need contract or project-based professionals, or support with payroll and administration for a contractual workforce.',
    choose: 'Choose: Contract Staffing or Third-Party Payroll',
    link: 'Send a staffing enquiry',
    enquiry: 'Contract Staffing',
  },
  {
    icon: '⌘',
    title: 'Technology services',
    description:
      'You want guidance on technology decisions, or support with software, data, database or cloud work.',
    choose: 'Choose: IT Consulting or Technology & Digital Solutions',
    link: 'Send a technology enquiry',
    enquiry: 'IT Consulting',
  },
  {
    icon: '▤',
    title: 'Job opportunities',
    description:
      'You are looking for a new role. Submit your resume on the Careers page, or send us a question about the recruitment process.',
    choose: 'Choose: Job Seeker Enquiry for questions',
    enquiry: 'Job Seeker Enquiry',
  },
];

function Contact() {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
    website: '',
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [serverMessage, setServerMessage] = useState("");

  // Automatically select enquiry type from the URL.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const serviceSlug = params.get('service');

    if (!serviceSlug) return;

    // Convert the URL slug into the full enquiry type.
    const matchedService = serviceSlugMap[serviceSlug.toLowerCase()];

    if (matchedService && enquiryTypes.includes(matchedService)) {
      setFormData((previous) => ({
        ...previous,
        service: matchedService,
      }));
    }

    // Scroll to the enquiry form.
    window.requestAnimationFrame(() => {
      document.getElementById('contact-form')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  }, []);

  // Handle input changes.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: '',
      }));
    }

    setStatus('');
    setServerMessage('');
  };

  // Validate form fields.
  const validateForm = () => {
    const newErrors = {};

    if (formData.full_name.trim().length < 2) {
      newErrors.full_name = 'Please enter your full name.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email)
    ) {
      newErrors.email = 'Please enter a valid email address.';
    }

    const phone = formData.phone.replace(/[\s\-().]/g, '');

    if (!phone) {
      newErrors.phone = 'Please enter your phone number.';
    } else if (!/^\+?\d{7,15}$/.test(phone)) {
      newErrors.phone = 'Please enter a valid phone number.';
    }

    if (!formData.service) {
      newErrors.service = 'Please select an enquiry type.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please enter your message.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message =
        'Please add a little more detail (at least 10 characters).';
    }

    return newErrors;
  };

 
const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateForm();
    setErrors(validationErrors);
    setServerMessage("");

    if (Object.keys(validationErrors).length > 0) {
      setStatus("error");
      const firstField = Object.keys(validationErrors)[0];
      document.getElementById(firstField)?.focus();
      return;
    }

    try {
      setStatus("submitting");

      const response = await API.post("/api/contact", formData);

      setStatus("success");
      setServerMessage(
        response.data.message || "Your enquiry has been submitted successfully!"
      );

      setFormData({
        full_name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        message: "",
        website: "",
      });
      setErrors({});
    } catch (error) {
      console.error("Contact form submission error:", error);
      setStatus("server-error");
      setServerMessage(
        error.response?.data?.message ||
          "Unable to submit your enquiry. Please try again later."
      );
    }
  };

  // Select an enquiry type from the guidance cards.
  const selectEnquiry = (enquiry) => {
    setFormData((previous) => ({
      ...previous,
      service: enquiry,
    }));

    setErrors((previous) => ({
      ...previous,
      service: '',
    }));

    setStatus('');

    document.getElementById('contact-form')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero" aria-labelledby="page-title">
        <div className="container page-hero-inner">
          <div className="page-hero-copy">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li aria-current="page">Contact Us</li>
              </ol>
            </nav>

            <p className="eyebrow">Contact us</p>

            <h1 id="page-title">Let’s Start a Conversation</h1>

            <p className="lead">
              Tell us about your business requirements or career goals.
              Our team will get in touch to understand how we can help.
            </p>
          </div>

          <ul
            className="hero-paths"
            aria-label="Choose how you want to contact us"
          >
            <li>
              <a className="hero-path" href="#contact-form">
                <span className="hero-path-icon" aria-hidden="true">
                  ▤
                </span>

                <span className="hero-path-text">
                  <span className="hero-path-label">For businesses</span>
                  <span className="hero-path-title">
                    Send a business enquiry
                  </span>
                  <span className="hero-path-desc">
                    Recruitment, staffing, payroll or technology requirements
                  </span>
                </span>

                <span className="hero-path-arrow" aria-hidden="true">
                  ↓
                </span>
              </a>
            </li>

            <li>
              <Link className="hero-path" to="/careers#apply">
                <span className="hero-path-icon" aria-hidden="true">
                  ◎
                </span>

                <span className="hero-path-text">
                  <span className="hero-path-label">For job seekers</span>
                  <span className="hero-path-title">
                    Submit your resume
                  </span>
                  <span className="hero-path-desc">
                    Share your profile on our Careers page
                  </span>
                </span>

                <span className="hero-path-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* CONTACT FORM AND CONTACT INFORMATION */}
      <section
        id="contact-form"
        className="section section-grey"
        aria-labelledby="form-title"
      >
        <div className="container">
          <div className="section-head reveal">
            <p className="eyebrow eyebrow-dark">Send an enquiry</p>

            <h2 id="form-title">How can we help you?</h2>

            <p>
              Share a few details about your requirement or question and
              choose the enquiry type that fits best.
            </p>
          </div>

          <div className="contact-grid">
            <form
              id="contact-form-el"
              className="form-card reveal"
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby="form-title"
            >
              <p className="form-note">
                Fields marked <span className="req">*</span> are required.
              </p>

              <div className="form-grid">
                {/* FULL NAME */}
                <div className="field">
                  <label htmlFor="full_name">
                    Full Name <span className="req">*</span>
                  </label>

                  <input
                    id="full_name"
                    name="full_name"
                    type="text"
                    autoComplete="name"
                    value={formData.full_name}
                    onChange={handleChange}
                    aria-invalid={!!errors.full_name}
                    aria-describedby={
                      errors.full_name ? 'full_name-error' : undefined
                    }
                  />

                  {errors.full_name && (
                    <p id="full_name-error" className="field-error">
                      {errors.full_name}
                    </p>
                  )}
                </div>

                {/* EMAIL */}
                <div className="field">
                  <label htmlFor="email">
                    Business Email <span className="req">*</span>
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={!!errors.email}
                    aria-describedby={
                      errors.email ? 'email-error' : 'email-hint'
                    }
                  />

                  <p id="email-hint" className="field-hint">
                    Job seekers can use a personal email address.
                  </p>

                  {errors.email && (
                    <p id="email-error" className="field-error">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* PHONE */}
                <div className="field">
                  <label htmlFor="phone">
                    Phone Number <span className="req">*</span>
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    aria-invalid={!!errors.phone}
                    aria-describedby={
                      errors.phone ? 'phone-error' : undefined
                    }
                  />

                  {errors.phone && (
                    <p id="phone-error" className="field-error">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* COMPANY */}
                <div className="field">
                  <label htmlFor="company">
                    Company Name <span className="optional">(optional)</span>
                  </label>

                  <input
                    id="company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>

                {/* ENQUIRY TYPE */}
                <div className="field field-full">
                  <label htmlFor="service">
                    Enquiry Type <span className="req">*</span>
                  </label>

                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    aria-invalid={!!errors.service}
                    aria-describedby={
                      errors.service ? 'service-error' : undefined
                    }
                  >
                    <option value="">Select an enquiry type</option>

                    {enquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>

                  {errors.service && (
                    <p id="service-error" className="field-error">
                      {errors.service}
                    </p>
                  )}
                </div>

                {/* MESSAGE */}
                <div className="field field-full">
                  <label htmlFor="message">
                    Message <span className="req">*</span>
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    maxLength="3000"
                    placeholder="Tell us about your requirement, the roles or services you need, or your question."
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={!!errors.message}
                    aria-describedby={
                      errors.message ? 'message-error' : undefined
                    }
                  />

                  {errors.message && (
                    <p id="message-error" className="field-error">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              {/* HONEYPOT FIELD FOR FUTURE ANTI-SPAM PROTECTION */}
              <div className="hp-field" aria-hidden="true">
                <label htmlFor="website">Leave this field empty</label>

                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex="-1"
                  autoComplete="off"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>

                <button
                className="btn btn-primary form-submit"
                type="submit"
                disabled={status === "submitting"}
              >
                {status === "submitting" ? "Sending..." : "Send Enquiry"}
              </button>

              {status === 'error' && (
                <div className="form-status is-error" role="alert">
                  <p>Please correct the highlighted fields and try again.</p>
                </div>
              )}

              {(status === "success" || status === "server-error") && (
                <div
                  className={`form-status ${
                    status === "success" ? "is-notice" : "is-error"
                  }`}
                  role={status === "success" ? "status" : "alert"}
                >
                  <p>{serverMessage}</p>
                </div>
              )}
            </form>

            {/* CONTACT INFORMATION */}
            <aside
              className="contact-panel reveal"
              aria-labelledby="info-title"
            >
              <h2 id="info-title" className="contact-panel-title">
                Contact information
              </h2>

              <ul className="contact-details">
                <li>
                  <span className="contact-icon" aria-hidden="true">
                    ✉
                  </span>

                  <div>
                    <span className="contact-label">Business Email</span>
                    <span className="contact-value">
                      [Business email address]
                    </span>
                  </div>
                </li>

                <li>
                  <span className="contact-icon" aria-hidden="true">
                    ☎
                  </span>

                  <div>
                    <span className="contact-label">Phone Number</span>
                    <span className="contact-value">[Phone number]</span>
                  </div>
                </li>

                <li>
                  <span className="contact-icon" aria-hidden="true">
                    ⌖
                  </span>

                  <div>
                    <span className="contact-label">Office Address</span>
                    <span className="contact-value">[Office address]</span>
                  </div>
                </li>
              </ul>

              <div className="contact-panel-note">
                <h3>Looking for a job?</h3>

                <p>
                  To share your resume, please use the form on our Careers
                  page so our recruitment team receives your full profile.
                </p>

                <Link
                  className="text-link text-link-light"
                  to="/careers#apply"
                >
                  Go to Careers <span aria-hidden="true">→</span>
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ENQUIRY GUIDANCE */}
      <section className="section" aria-labelledby="guide-title">
        <div className="container">
          <div className="section-head section-head-center reveal">
            <p className="eyebrow eyebrow-dark">Which enquiry fits?</p>

            <h2 id="guide-title">Not sure what to choose?</h2>

            <p>
              Use this guide to pick the right enquiry type, so your message
              reaches the right person faster.
            </p>
          </div>

          <ul className="values-grid connect-grid guide-grid">
            {guidanceCards.map((card) => (
              <li className="value-card reveal" key={card.title}>
                <div className="icon" aria-hidden="true">
                  {card.icon}
                </div>

                <div>
                  <h3>{card.title}</h3>

                  <p>{card.description}</p>

                  <p className="guide-choose">{card.choose}</p>

                  {card.enquiry === 'Job Seeker Enquiry' ? (
                    <div className="guide-links">
                      <Link
                        className="text-link"
                        to="/careers#apply"
                      >
                        Submit your resume <span aria-hidden="true">→</span>
                      </Link>

                      <a
                        className="text-link"
                        href="#contact-form"
                        onClick={(event) => {
                          event.preventDefault();
                          selectEnquiry(card.enquiry);
                        }}
                      >
                        Ask a question <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  ) : (
                    <a
                      className="text-link"
                      href="#contact-form"
                      onClick={(event) => {
                        event.preventDefault();
                        selectEnquiry(card.enquiry);
                      }}
                    >
                      {card.link} <span aria-hidden="true">→</span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export default Contact;
