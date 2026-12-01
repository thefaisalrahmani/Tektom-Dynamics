const express = require("express");
const router = express.Router();

const Candidate = require("../models/Candidate");
const Contact = require("../models/Contact");
const adminAuth = require("../middleware/adminAuth");

// Dashboard Statistics
router.get("/", adminAuth, async (req, res) => {
  try {
    const [
      totalApplications,
      newApplications,
      shortlistedApplications,
      totalContactEnquiries,
    ] = await Promise.all([
      Candidate.countDocuments(),
      Candidate.countDocuments({ application_status: "New" }),
      Candidate.countDocuments({ application_status: "Shortlisted" }),
      Contact.countDocuments(),
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalApplications,
        newApplications,
        shortlistedApplications,
        totalContactEnquiries,
      },
    });
  } catch (error) {
    console.error("Dashboard statistics error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard statistics.",
    });
  }
});

module.exports = router;
