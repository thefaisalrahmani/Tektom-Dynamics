const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    jobId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    responsibilities: {
      type: [String],
      default: [],
    },

    requirements: {
      type: [String],
      default: [],
    },

    required_skills: {
      type: [String],
      default: [],
    },

    experience: {
      type: String,
      required: true,
      trim: true,
    },

    employment_type: {
      type: String,
      enum: ["Full Time", "Part Time", "Internship", "Contract"],
      required: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    openings: {
      type: Number,
      default: 1,
      min: 1,
    },

    status: {
      type: String,
      enum: ["Open", "Closed"],
      default: "Open",
    },

    application_deadline: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Job", jobSchema);
