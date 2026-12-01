
const express = require("express");
const router = express.Router();

const ContactMessage = require("../models/ContactMessage");

// POST: Save Contact Us message
router.post("/", async (req, res) => {
  try {
    const { firstName, lastName, email, phone, message } = req.body;

    if (!firstName || !lastName || !email || !message) {
      return res.status(400).json({
        message: "Please fill all required fields.",
      });
    }

    const newContactMessage = new ContactMessage({
      firstName,
      lastName,
      email,
      phone,
      message,
    });

    await newContactMessage.save();

    return res.status(201).json({
      message: "Your message has been sent successfully!",
    });
  } catch (error) {
    console.error("Contact form error:", error);

    return res.status(500).json({
      message: "Failed to send message. Please try again.",
    });
  }
});

module.exports = router;