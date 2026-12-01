const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Job = require("../models/Job");

// GET: Fetch all open jobs (Public)
router.get("/", async (req, res) => {
  try {
    const jobs = await Job.find({
      status: "Open",
      $or: [
        { application_deadline: null },
        { application_deadline: { $gte: new Date() } },
      ],
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    console.error("Fetch jobs error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch job openings.",
    });
  }
});

// GET: Fetch one open job by MongoDB ID or Job ID (Public)
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const identityConditions = [{ jobId: id.toUpperCase() }];

    if (mongoose.Types.ObjectId.isValid(id)) {
      identityConditions.push({ _id: id });
    }

    const job = await Job.findOne({
      $and: [
        { $or: identityConditions },
        { status: "Open" },
        {
          $or: [
            { application_deadline: null },
            { application_deadline: { $gte: new Date() } },
          ],
        },
      ],
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job opening not found or no longer available.",
      });
    }

    res.status(200).json({
      success: true,
      job,
    });
  } catch (error) {
    console.error("Fetch job details error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch job details.",
    });
  }
});

module.exports = router;
