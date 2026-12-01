
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => Boolean(localStorage.getItem("userToken"))
  );

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const syncAuth = () => {
      setIsLoggedIn(Boolean(localStorage.getItem("userToken")));
    };

    window.addEventListener("userAuthChanged", syncAuth);
    window.addEventListener("storage", syncAuth);

    syncAuth();

    return () => {
      window.removeEventListener("userAuthChanged", syncAuth);
      window.removeEventListener("storage", syncAuth);
    };
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 960) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userInfo");

    window.dispatchEvent(new Event("userAuthChanged"));

    closeMenu();
    navigate("/");
  };

  const currentPath = location.pathname;

  return (
    <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
      <div className="container header-inner">
        {/* Company Logo */}
        <Link
          className="brand"
          to="/"
          aria-label="Tektom Dynamics home"
          onClick={closeMenu}
        >
          <img
            src="/assets/images/logo-placeholder.svg"
            alt="Tektom Dynamics"
            width="216"
            height="40"
          />
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={isMenuOpen}
          aria-controls="primary-nav"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsMenuOpen((previous) => !previous)}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        {/* Main Navigation */}
        <nav
          id="primary-nav"
          className={`primary-nav ${isMenuOpen ? "is-open" : ""}`}
          aria-label="Primary"
        >
          <ul>
            <li>
              <Link
                to="/"
                aria-current={currentPath === "/" ? "page" : undefined}
                onClick={closeMenu}
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                aria-current={currentPath === "/about" ? "page" : undefined}
                onClick={closeMenu}
              >
                About Us
              </Link>
            </li>

            <li>
              <Link
                to="/services"
                aria-current={currentPath === "/services" ? "page" : undefined}
                onClick={closeMenu}
              >
                Services
              </Link>
            </li>

            <li>
              <Link
                to="/careers"
                aria-current={currentPath === "/careers" ? "page" : undefined}
                onClick={closeMenu}
              >
                Careers
              </Link>
            </li>

            <li>
              <Link
                to="/contact"
                aria-current={currentPath === "/contact" ? "page" : undefined}
                onClick={closeMenu}
              >
                Contact Us
              </Link>
            </li>
          </ul>

          {/* Hire Talent */}
          <Link
            className="btn btn-primary nav-cta"
            to="/contact"
            onClick={closeMenu}
          >
            Hire Talent
          </Link>

          {/* Authentication Navigation */}
          {isLoggedIn ? (
            <>
              <Link
                className="nav-login"
                to="/user/dashboard"
                onClick={closeMenu}
              >
                My Dashboard
              </Link>

              <button
                type="button"
                className="btn btn-primary nav-cta nav-signup"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                className="nav-login"
                to="/login"
                onClick={closeMenu}
              >
                Login
              </Link>

              <Link
                className="btn btn-primary nav-cta nav-signup"
                to="/signup"
                onClick={closeMenu}
              >
                Sign Up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
