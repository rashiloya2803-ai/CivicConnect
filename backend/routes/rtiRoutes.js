
const express = require("express");
const router = express.Router();

const RTIApplication = require("../models/RTIApplication");
const authMiddleware = require("../middleware/authMiddleware");

// Only citizens can use their personal RTI features
const citizenOnly = (req, res, next) => {
  if (req.user.role !== "citizen") {
    return res.status(403).json({
      message: "Only citizens can access their RTI applications.",
    });
  }
  next();
};

// Only admins can view all RTI applications
const adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Only administrators can access this resource.",
    });
  }
  next();
};

// ADMIN: Get all citizens' RTI applications
router.get("/admin/all", authMiddleware, adminOnly, async (req, res) => {
  try {
    const applications = await RTIApplication.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    console.error("Admin RTI fetch error:", error);
    res.status(500).json({
      message: "Unable to fetch RTI applications.",
    });
  }
});

// CITIZEN: Save an RTI application
router.post("/save", authMiddleware, citizenOnly, async (req, res) => {
  try {
    const {
      referenceNumber,
      department,
      submissionDate,
      language,
      draftContent,
    } = req.body;

    if (
      !referenceNumber?.trim() ||
      !department?.trim() ||
      !submissionDate
    ) {
      return res.status(400).json({
        message: "Reference number, department and submission date are required.",
      });
    }

    const date = new Date(submissionDate);

    if (Number.isNaN(date.getTime())) {
      return res.status(400).json({
        message: "Please provide a valid submission date.",
      });
    }

    const expectedResponseDate = new Date(date);
    expectedResponseDate.setDate(expectedResponseDate.getDate() + 30);

    const application = await RTIApplication.create({
      user: req.user.id,
      referenceNumber: referenceNumber.trim(),
      department: department.trim(),
      submissionDate: date,
      language: language === "Hindi" ? "Hindi" : "English",
      draftContent: draftContent || "",
      expectedResponseDate,
    });

    res.status(201).json({
      message: "RTI application saved successfully.",
      application,
    });
  } catch (error) {
    console.error("RTI save error:", error);
    res.status(500).json({
      message: "Unable to save RTI application.",
    });
  }
});

// CITIZEN: Get only the logged-in citizen's applications
router.get("/my-applications", authMiddleware, citizenOnly, async (req, res) => {
  try {
    const applications = await RTIApplication.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    console.error("RTI fetch error:", error);
    res.status(500).json({
      message: "Unable to fetch RTI applications.",
    });
  }
});

// CITIZEN: Get one application belonging to the logged-in citizen
router.get("/:id", authMiddleware, citizenOnly, async (req, res) => {
  try {
    const application = await RTIApplication.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!application) {
      return res.status(404).json({
        message: "RTI application not found.",
      });
    }

    res.json(application);
  } catch (error) {
    res.status(400).json({
      message: "Invalid application ID.",
    });
  }
});

// CITIZEN: Manually update application status
router.patch("/:id/status", authMiddleware, citizenOnly, async (req, res) => {
  try {
    const allowedStatuses = [
      "Submitted",
      "Awaiting Response",
      "Response Received",
      "Closed",
    ];

    const { status } = req.body;

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid RTI application status.",
      });
    }

    const application = await RTIApplication.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      { status },
      { new: true, runValidators: true }
    );

    if (!application) {
      return res.status(404).json({
        message: "RTI application not found.",
      });
    }

    res.json({
      message: "RTI status updated successfully.",
      application,
    });
  } catch (error) {
    res.status(400).json({
      message: "Unable to update RTI status.",
    });
  }
});

module.exports = router;
