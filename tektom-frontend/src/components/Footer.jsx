
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">

        {/* Company Information */}
        <div className="footer-about">
          <img
            src="/assets/images/logo-placeholder.svg"
            alt="Tektom Dynamics"
            width="190"
            height="35"
            className="footer-logo"
          />

          <p>
            Tektom Dynamics provides recruitment, staffing, IT consulting
            and technology services for businesses and professionals.
          </p>

          <a
            className="social"
            href="#"
            aria-label="Tektom Dynamics on LinkedIn"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              aria-hidden="true"
            >
              <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.82-1.96 3.75-1.96 4 0 4.74 2.5 4.74 5.75V21h-4v-5.1c0-1.2-.03-2.8-1.8-2.8-1.8 0-2.07 1.35-2.07 2.7V21h-4z" />
            </svg>
          </a>
        </div>

        {/* Quick Links */}
        <nav aria-label="Quick links">
          <h2 className="footer-title">Quick Links</h2>

          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/careers">Careers</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </nav>

        {/* Services */}
        <nav aria-label="Services">
          <h2 className="footer-title">Services</h2>

          <ul>
            <li><a href="/services">Recruitment &amp; Talent Acquisition</a></li>
            <li><a href="/services">Permanent Staffing</a></li>
            <li><a href="/services">Contract Staffing</a></li>
            <li><a href="/services">Third-Party Payroll</a></li>
            <li><a href="/services">IT Consulting</a></li>
            <li><a href="/services">Technology &amp; Digital Solutions</a></li>
          </ul>
        </nav>

        {/* Contact Information */}
        <div>
          <h2 className="footer-title">Contact</h2>

          <ul className="contact-list">
            <li>
              <span>Email</span> [Business email address]
            </li>
            <li>
              <span>Phone</span> [Phone number]
            </li>
            <li>
              <span>Address</span> [Office address]
            </li>
          </ul>
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            &copy; {currentYear} Tektom Dynamics Pvt. Ltd. All rights reserved.
          </p>

          <p>Recruitment &middot; Staffing &middot; IT Consulting</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
