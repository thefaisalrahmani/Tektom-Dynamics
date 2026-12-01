const express = require("express");
const router = express.Router();

const Contact = require("../models/Contact");
const adminAuth = require("../middleware/adminAuth");
const transporter = require("../config/mailer");

// GET: Fetch all contact enquiries (Admin only)
router.get("/", adminAuth, async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: contacts.length,
      contacts,
    });
  } catch (error) {
    console.error("Fetch contact enquiries error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch contact enquiries.",
    });
  }
});

// PATCH: Update contact enquiry status (Admin only)
router.patch("/:id/status", adminAuth, async (req, res) => {
  try {
    const { enquiry_status } = req.body;

    const allowedStatuses = ["New", "Read", "Replied"];

    if (!allowedStatuses.includes(enquiry_status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry status.",
      });
    }

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { enquiry_status },
      { new: true, runValidators: true },
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact enquiry not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Enquiry status updated successfully.",
      contact,
    });
  } catch (error) {
    console.error("Update enquiry status error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to update enquiry status.",
    });
  }
});

// POST: Reply to a contact enquiry (Admin only)
router.post("/:id/reply", adminAuth, async (req, res) => {
  try {
    const { reply } = req.body;

    // Validate reply
    if (!reply || !reply.trim()) {
      return res.status(400).json({
        success: false,
        message: "Reply message is required.",
      });
    }

    if (reply.trim().length > 5000) {
      return res.status(400).json({
        success: false,
        message: "Reply cannot exceed 5000 characters.",
      });
    }

    // Find the enquiry
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact enquiry not found.",
      });
    }

    const trimmedReply = reply.trim();

    // Convert reply text safely for HTML
    const escapedReply = trimmedReply
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;")
      .replace(/\n/g, "<br>");

    // Send email
    await transporter.sendMail({
      from: `"Tektom Dynamics" <${process.env.EMAIL_FROM}>`,
      to: contact.email,
      replyTo: process.env.EMAIL_FROM,
      subject: `Re: Your enquiry regarding ${contact.service}`,
      text: trimmedReply,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2 style="color: #1a365d;">Tektom Dynamics</h2>

          <p>Dear ${contact.full_name},</p>

          <div>
            ${escapedReply}
          </div>

          <br />

          <p>Regards,</p>
          <p><strong>Tektom Dynamics Pvt. Ltd.</strong></p>
        </div>
      `,
    });

    // Save reply history after successful email delivery
    contact.replies.push({
      message: trimmedReply,
      sent_to: contact.email,
      sent_at: new Date(),
    });

    // Update enquiry status
    contact.enquiry_status = "Replied";

    await contact.save();

    res.status(200).json({
      success: true,
      message: "Reply sent and saved successfully!",
      contact,
    });
  } catch (error) {
    console.error("Send enquiry reply error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to send reply. Please try again.",
    });
  }
});

// DELETE: Delete a contact enquiry (Admin only)
router.delete("/:id", adminAuth, async (req, res) => {
  try {
    const deletedContact = await Contact.findByIdAndDelete(req.params.id);

    if (!deletedContact) {
      return res.status(404).json({
        success: false,
        message: "Contact enquiry not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Contact enquiry deleted successfully.",
    });
  } catch (error) {
    console.error("Delete contact enquiry error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to delete contact enquiry.",
    });
  }
});

// POST: Submit a contact enquiry
router.post("/", async (req, res) => {
  try {
    const { full_name, email, phone, company, service, message, website } =
      req.body;

    // Honeypot spam protection
    if (website) {
      return res.status(400).json({
        success: false,
        message: "Invalid submission.",
      });
    }

    // Check required fields
    if (
      !full_name?.trim() ||
      !email?.trim() ||
      !phone?.trim() ||
      !service?.trim() ||
      !message?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields.",
      });
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    // Validate message length
    if (message.trim().length < 10 || message.trim().length > 3000) {
      return res.status(400).json({
        success: false,
        message: "Message must contain between 10 and 3000 characters.",
      });
    }

    // Save enquiry in MongoDB
    const newContact = await Contact.create({
      full_name,
      email,
      phone,
      company,
      service,
      message,
    });

    return res.status(201).json({
      success: true,
      message: "Your enquiry has been submitted successfully!",
      contactId: newContact._id,
    });
  } catch (error) {
    console.error("Contact submission error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again later.",
    });
  }
});

module.exports = router;
