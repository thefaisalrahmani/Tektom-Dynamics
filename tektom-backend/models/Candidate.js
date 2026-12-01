const mongoose = require("mongoose");

const candidateSchema = new mongoose.Schema(
  {
    // Link application to the registered user
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Candidate details
    full_name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    experience: {
      type: String,
      required: true,
      enum: [
        "Fresher",
        "Less than 1 year",
        "1–3 years",
        "3–5 years",
        "5–10 years",
        "More than 10 years",
      ],
    },

    preferred_role: {
      type: String,
      trim: true,
      default: "",
    },

    skills: {
      type: String,
      required: true,
      trim: true,
    },

    consent: {
      type: Boolean,
      required: true,
      validate: {
        validator: (value) => value === true,
        message: "Candidate consent is required.",
      },
    },

    // General resume or specific job application
    application_type: {
      type: String,
      enum: ["general", "job"],
      required: true,
      default: "general",
    },

    // Used only for specific job applications
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      default: null,
    },

    // Uploaded resume
    resume: {
      url: {
        type: String,
        required: true,
      },

      public_id: {
        type: String,
        required: true,
      },

      format: {
        type: String,
        required: true,
      },

      original_filename: {
        type: String,
        required: true,
      },
    },

    // Application status
    application_status: {
      type: String,
      enum: ["New", "Under Review", "Shortlisted", "Rejected", "Selected"],
      default: "New",
    },

    // Message visible to the candidate
    candidate_message: {
      type: String,
      trim: true,
      default: "",
    },

    // Application status history
    status_history: [
      {
        status: {
          type: String,
          enum: ["New", "Under Review", "Shortlisted", "Rejected", "Selected"],
          required: true,
        },

        message: {
          type: String,
          trim: true,
          default: "",
        },

        changedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Candidate", candidateSchema);
