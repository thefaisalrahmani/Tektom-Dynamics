const express = require("express");
const router = express.Router();

const Job = require("../models/Job");
const Candidate = require("../models/Candidate");
const adminAuth = require("../middleware/adminAuth");

// All routes in this file require admin authentication
router.use(adminAuth);

// POST: Create a new job (Admin only)
router.post("/", async (req, res) => {
  try {
    const {
      jobId,
      title,
      description,
      responsibilities,
      requirements,
      required_skills,
      experience,
      employment_type,
      location,
      openings,
      application_deadline,
    } = req.body;

    // Validate required fields
    if (
      !jobId?.trim() ||
      !title?.trim() ||
      !description?.trim() ||
      !experience?.trim() ||
      !employment_type?.trim() ||
      !location?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required job details.",
      });
    }

    // Check duplicate Job ID
    const existingJob = await Job.findOne({
      jobId: jobId.trim().toUpperCase(),
    });

    if (existingJob) {
      return res.status(409).json({
        success: false,
        message: "This Job ID already exists.",
      });
    }

    const job = await Job.create({
      jobId,
      title,
      description,
      responsibilities,
      requirements,
      required_skills,
      experience,
      employment_type,
      location,
      openings,
      application_deadline,
    });

    res.status(201).json({
      success: true,
      message: "Job opening created successfully.",
      job,
    });
  } catch (error) {
    console.error("Create job error:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This Job ID already exists.",
      });
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to create job opening.",
    });
  }
});

// GET: Fetch all jobs (Admin only)
router.get("/", async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    console.error("Fetch admin jobs error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch jobs.",
    });
  }
});

// PUT: Update job details (Admin only)
router.put("/:id", async (req, res) => {
  try {
    const allowedFields = [
      "jobId",
      "title",
      "description",
      "responsibilities",
      "requirements",
      "required_skills",
      "experience",
      "employment_type",
      "location",
      "openings",
      "application_deadline",
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one field to update.",
      });
    }

    if (updates.jobId !== undefined) {
      if (typeof updates.jobId !== "string" || !updates.jobId.trim()) {
        return res.status(400).json({
          success: false,
          message: "Please provide a valid Job ID.",
        });
      }

      updates.jobId = updates.jobId.trim().toUpperCase();

      const duplicateJob = await Job.findOne({
        jobId: updates.jobId,
        _id: { $ne: req.params.id },
      });

      if (duplicateJob) {
        return res.status(409).json({
          success: false,
          message: "This Job ID already exists.",
        });
      }
    }

    const job = await Job.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job opening not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Job updated successfully.",
      job,
    });
  } catch (error) {
    console.error("Update job error:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This Job ID already exists.",
      });
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to update job.",
    });
  }
});

// PATCH: Open or close a job (Admin only)
router.patch("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Open", "Closed"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be Open or Closed.",
      });
    }

    const job = await Job.findByIdAndUpdate(
      req.params.id,
      { status },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job opening not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: `Job ${status.toLowerCase()} successfully.`,
      job,
    });
  } catch (error) {
    console.error("Update job status error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to update job status.",
    });
  }
});

// DELETE: Delete a job (Admin only)
router.delete("/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job opening not found.",
      });
    }

    // Prevent deletion if candidates have applied
    const applicationCount = await Candidate.countDocuments({
      jobId: job._id,
    });

    if (applicationCount > 0) {
      return res.status(409).json({
        success: false,
        message:
          "This job has applications. Close the job instead of deleting it.",
        applicationCount,
      });
    }

    await Job.deleteOne({ _id: job._id });

    res.status(200).json({
      success: true,
      message: "Job deleted successfully.",
    });
  } catch (error) {
    console.error("Delete job error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to delete job.",
    });
  }
});

module.exports = router;
