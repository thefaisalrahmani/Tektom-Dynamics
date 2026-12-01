const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Candidate = require("../models/Candidate");
const Job = require("../models/Job");
const User = require("../models/User");
const cloudinary = require("../config/cloudinary");
const upload = require("../middleware/upload");
const adminAuth = require("../middleware/adminAuth");
const userAuth = require("../middleware/userAuth");

const allowedStatuses = [
  "New",
  "Under Review",
  "Shortlisted",
  "Rejected",
  "Selected",
];

// =====================================================
// ADMIN ROUTES
// =====================================================

// GET: Fetch all candidate applications (Admin only)
router.get("/", adminAuth, async (req, res) => {
  try {
    const candidates = await Candidate.find()
      .populate("jobId", "jobId title")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: candidates.length,
      candidates,
    });
  } catch (error) {
    console.error("Fetch candidates error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch candidate applications.",
    });
  }
});

// PATCH: Update application status and candidate-visible message
router.patch("/:id/status", adminAuth, async (req, res) => {
  try {
    const { application_status, candidate_message } = req.body;

    if (
      application_status !== undefined &&
      !allowedStatuses.includes(application_status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid application status.",
      });
    }

    if (
      candidate_message !== undefined &&
      typeof candidate_message !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Candidate message must be text.",
      });
    }

    if (application_status === undefined && candidate_message === undefined) {
      return res.status(400).json({
        success: false,
        message: "Please provide a status or candidate message.",
      });
    }

    const existingCandidate = await Candidate.findById(req.params.id);

    if (!existingCandidate) {
      return res.status(404).json({
        success: false,
        message: "Candidate not found.",
      });
    }

    const newStatus =
      application_status || existingCandidate.application_status;

    const message =
      candidate_message === undefined ? "" : candidate_message.trim();

    const update = {
      $push: {
        status_history: {
          status: newStatus,
          message,
          changedAt: new Date(),
        },
      },
    };

    if (application_status !== undefined) {
      update.$set = { application_status };
    }

    if (candidate_message !== undefined) {
      update.$set = {
        ...(update.$set || {}),
        candidate_message: message,
      };
    }

    const candidate = await Candidate.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    }).populate("jobId", "jobId title");

    res.status(200).json({
      success: true,
      message: "Application updated successfully.",
      candidate,
    });
  } catch (error) {
    console.error("Update candidate application error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to update candidate application.",
    });
  }
});

// DELETE: Delete candidate application (Admin only)
router.delete("/:id", adminAuth, async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);

    if (!candidate) {
      return res.status(404).json({
        success: false,
        message: "Candidate not found.",
      });
    }

    // Delete resume from Cloudinary first
    if (candidate.resume?.public_id) {
      const cloudinaryResult = await cloudinary.uploader.destroy(
        candidate.resume.public_id,
        {
          resource_type: "raw",
        },
      );

      if (
        cloudinaryResult.result !== "ok" &&
        cloudinaryResult.result !== "not found"
      ) {
        return res.status(500).json({
          success: false,
          message:
            "Failed to delete candidate resume. Candidate was not deleted.",
        });
      }
    }

    await Candidate.deleteOne({ _id: candidate._id });

    return res.status(200).json({
      success: true,
      message: "Candidate application deleted successfully.",
    });
  } catch (error) {
    console.error("Delete candidate error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to delete candidate application.",
    });
  }
});

// =====================================================
// USER ROUTES
// =====================================================

// GET: Fetch applications belonging to the logged-in user
router.get("/my-applications", userAuth, async (req, res) => {
  try {
    const applications = await Candidate.find({
      userId: req.user._id,
    })
      .populate("jobId", "jobId title location employment_type")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    console.error("Fetch my applications error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch your applications.",
    });
  }
});

// POST: Submit a general resume or specific job application
router.post("/", userAuth, (req, res) => {
  upload.single("resume")(req, res, async (uploadError) => {
    if (uploadError) {
      return res.status(400).json({
        success: false,
        message: uploadError.message,
      });
    }

    let uploadedFile = null;

    try {
      const {
        phone,
        location,
        experience,
        preferred_role,
        skills,
        consent,
        application_type,
        jobId,
      } = req.body;

      // Validate required fields
      if (
        !phone?.trim() ||
        !location?.trim() ||
        !experience?.trim() ||
        !skills?.trim()
      ) {
        return res.status(400).json({
          success: false,
          message: "Please provide all required fields.",
        });
      }

      // Validate logged-in user's account
      const user = await User.findById(req.user._id);

      if (!user || user.status !== "active") {
        return res.status(401).json({
          success: false,
          message: "Please log in with an active account.",
        });
      }

      // Validate consent
      if (consent !== "true") {
        return res.status(400).json({
          success: false,
          message: "Your consent is required to submit the application.",
        });
      }

      // Validate application type
      const type = application_type || (jobId ? "job" : "general");

      if (!["general", "job"].includes(type)) {
        return res.status(400).json({
          success: false,
          message: "Invalid application type.",
        });
      }

      let selectedJob = null;

      if (type === "job") {
        if (!jobId || !mongoose.Types.ObjectId.isValid(jobId)) {
          return res.status(400).json({
            success: false,
            message: "Please select a valid job opening.",
          });
        }

        selectedJob = await Job.findById(jobId);

        if (!selectedJob || selectedJob.status !== "Open") {
          return res.status(404).json({
            success: false,
            message: "This job opening is not available.",
          });
        }

        if (
          selectedJob.application_deadline &&
          selectedJob.application_deadline < new Date()
        ) {
          return res.status(400).json({
            success: false,
            message: "The application deadline for this job has passed.",
          });
        }
      } else if (!preferred_role?.trim()) {
        return res.status(400).json({
          success: false,
          message: "Please enter your preferred job role.",
        });
      }

      // Validate resume
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Please upload your resume.",
        });
      }

      // Prepare a safe filename
      const safeFilename = req.file.originalname
        .replace(/\.[^/.]+$/, "")
        .replace(/[^a-zA-Z0-9_-]/g, "_");

      const extension = req.file.originalname.split(".").pop().toLowerCase();

      // Upload resume to Cloudinary
      const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            resource_type: "raw",
            type: "upload",
            access_mode: "public",
            folder: "tektom-dynamics/resumes",
            public_id: `${Date.now()}-${safeFilename}.${extension}`,
          },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          },
        );

        stream.end(req.file.buffer);
      });

      uploadedFile = uploadResult;

      // Save application linked to the logged-in user
      const candidate = await Candidate.create({
        userId: user._id,
        full_name: user.name,
        email: user.email,
        phone: phone.trim(),
        location: location.trim(),
        experience,
        preferred_role:
          type === "job" ? selectedJob.title : preferred_role.trim(),
        skills: skills.trim(),
        consent: true,
        application_type: type,
        jobId: type === "job" ? selectedJob._id : null,
        resume: {
          url: uploadResult.secure_url,
          public_id: uploadResult.public_id,
          format: extension,
          original_filename: req.file.originalname,
        },
        application_status: "New",
        candidate_message: "",
        status_history: [
          {
            status: "New",
            message: "Your application has been received.",
            changedAt: new Date(),
          },
        ],
      });

      return res.status(201).json({
        success: true,
        message: "Your application has been submitted successfully!",
        applicationId: candidate._id,
      });
    } catch (error) {
      console.error("Candidate application error:", error.message);

      // Clean up Cloudinary file if database saving fails
      if (uploadedFile?.public_id) {
        try {
          await cloudinary.uploader.destroy(uploadedFile.public_id, {
            resource_type: "raw",
          });
        } catch (deleteError) {
          console.error("Cloudinary cleanup error:", deleteError.message);
        }
      }

      return res.status(500).json({
        success: false,
        message: "Unable to submit your application. Please try again.",
      });
    }
  });
});

module.exports = router;
