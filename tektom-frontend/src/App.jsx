import ContactEnquiries from "./pages/ContactEnquiries";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute.jsx";
import ProtectedUserRoute from "./components/ProtectedUserRoute.jsx";
import AdminUsers from "./pages/AdminUsers.jsx";
import UserDashboard from "./pages/UserDashboard.jsx";
import AdminJobs from "./pages/AdminJobs.jsx";

import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Services from "./pages/Services.jsx";
import Careers from "./pages/Careers.jsx";
import Contact from "./pages/Contact.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

import AdminLogin from "./pages/AdminLogin.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import AdminCandidates from "./pages/AdminCandidates.jsx";

import UserSignup from "./pages/UserSignup.jsx";
import UserLogin from "./pages/UserLogin.jsx";

// Scroll Reveal Animation
function ScrollReveal() {
  const location = useLocation();

  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => {
        element.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries, observerInstance) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observerInstance.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  return null;
}

// Normal Website Layout
function WebsiteLayout() {
  return (
    <>
      <ScrollReveal />

      <Header />

      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

// Admin Panel Layout
function AdminLayout() {
  return (
    <Routes>
      <Route path="/login" element={<AdminLogin />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedAdminRoute>
            <AdminDashboard />
          </ProtectedAdminRoute>
        }
      />

      <Route
        path="/candidates"
        element={
          <ProtectedAdminRoute>
            <AdminCandidates />
          </ProtectedAdminRoute>
        }
      />

      <Route
        path="/contact-enquiries"
        element={
          <ProtectedAdminRoute>
            <ContactEnquiries />
          </ProtectedAdminRoute>
        }
      />

      {/* Users Management */}
      <Route
        path="/users"
        element={
          <ProtectedAdminRoute>
            <AdminUsers />
          </ProtectedAdminRoute>
        }
      />
        {/* Job Openings Management */}
        <Route
          path="/jobs"
          element={
            <ProtectedAdminRoute>
              <AdminJobs />
            </ProtectedAdminRoute>
          }
        />

    </Routes>
  );
}

// Main App
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Website */}
        <Route path="/*" element={<WebsiteLayout />} />

        {/* Admin Panel */}
        <Route path="/admin/*" element={<AdminLayout />} />

        {/* User Authentication */}
        <Route path="/signup" element={<UserSignup />} />
        <Route path="/login" element={<UserLogin />} />

        {/* Protected User Dashboard */}
        <Route
          path="/user/dashboard"
          element={
            <ProtectedUserRoute>
              <UserDashboard />
            </ProtectedUserRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
