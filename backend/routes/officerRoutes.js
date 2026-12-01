
const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

const Incident = require("../models/Incident");
const cloudinary = require("../config/cloudinary");
const upload = require("../middleware/uploadMiddleware");
const authMiddleware = require("../middleware/authMiddleware");
const officerMiddleware = require("../middleware/officerMiddleware");

// All routes below require an authenticated officer
router.use(authMiddleware);
router.use(officerMiddleware);

// Allowed complaint statuses
const allowedStatuses = [
  "Pending",
  "In Progress",
  "Resolved",
  "Rejected",
];

// GET: Officer dashboard statistics
router.get("/dashboard", async (req, res) => {
  try {
    const department = req.officer.department;

    const [total, pending, inProgress, resolved, rejected] =
      await Promise.all([
        Incident.countDocuments({ department }),
        Incident.countDocuments({ department, status: "Pending" }),
        Incident.countDocuments({ department, status: "In Progress" }),
        Incident.countDocuments({ department, status: "Resolved" }),
        Incident.countDocuments({ department, status: "Rejected" }),
      ]);

    res.json({
      department,
      statistics: {
        total,
        pending,
        inProgress,
        resolved,
        rejected,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to load dashboard statistics",
      error: error.message,
    });
  }
});

// GET: All complaints assigned to officer's department
router.get("/complaints", async (req, res) => {
  try {
    const { status } = req.query;

    const filter = {
      department: req.officer.department,
    };

    if (status) {
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          message: "Invalid complaint status",
        });
      }

      filter.status = status;
    }

    const complaints = await Incident.find(filter)
      .populate("submittedBy", "name")
      .sort({ createdAt: -1 });

    res.json(complaints);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch complaints",
      error: error.message,
    });
  }
});

// GET: Individual complaint details
router.get("/complaints/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid complaint ID",
      });
    }

    const complaint = await Incident.findOne({
      _id: req.params.id,
      department: req.officer.department,
    })
      .populate("submittedBy", "name")
      .populate("statusHistory.changedBy", "name");

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint not found in your department",
      });
    }

    res.json(complaint);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch complaint details",
      error: error.message,
    });
  }
});

// PATCH: Update complaint status and add remarks

// PATCH: Update complaint status and add remarks
router.patch("/complaints/:id/status", async (req, res) => {
  try {
    const { status, remarks } = req.body;

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid complaint ID",
      });
    }

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid complaint status",
      });
    }

    if (remarks !== undefined && typeof remarks !== "string") {
      return res.status(400).json({
        message: "Remarks must be text",
      });
    }

    const complaint = await Incident.findOne({
      _id: req.params.id,
      department: req.officer.department,
    });

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint not found in your department",
      });
    }

    const cleanRemarks = (remarks || "").trim();
    const previousStatus = complaint.status;

    if (status === "Resolved" && !cleanRemarks) {
      return res.status(400).json({
        message: "Please provide resolution remarks",
      });
    }

    // Update status
    complaint.status = status;

    // Reset escalation only when status changes
    if (previousStatus !== status) {
      complaint.escalationLevel = 0;
      complaint.isEscalated = false;
      complaint.lastEscalationAt = null;
      complaint.lastReminderAt = null;

      complaint.statusHistory.push({
        status,
        department: req.officer.department,
        changedBy: req.officer._id,
        remarks: cleanRemarks,
        changedAt: new Date(),
      });
    }

    if (cleanRemarks) {
      complaint.resolutionDetails = cleanRemarks;
    }

    await complaint.save();

    const updatedComplaint = await Incident.findById(complaint._id)
      .populate("submittedBy", "name")
      .populate("statusHistory.changedBy", "name");

    res.json({
      message: "Complaint updated successfully",
      complaint: updatedComplaint,
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to update complaint",
      error: error.message,
    });
  }
});

// POST: Add a visual progress update to a complaint
router.post(
  "/complaints/:id/progress",
  upload.single("image"),
  async (req, res) => {
    try {
      const { description } = req.body;

      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          message: "Invalid complaint ID",
        });
      }

      if (
  !description ||
  typeof description !== "string" ||
  !description.trim()
) {
  return res.status(400).json({
    message: "Please provide a progress description",
  });
}

if (!req.file) {
  return res.status(400).json({
    message: "A progress photo is required.",
  });
}

      const complaint = await Incident.findOne({
        _id: req.params.id,
        department: req.officer.department,
      });

      if (!complaint) {
        return res.status(404).json({
          message: "Complaint not found in your department",
        });
      }

      let imageUrl = "";
      let publicId = "";

      if (req.file) {
        const base64Image = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

        const uploadedImage = await cloudinary.uploader.upload(
          base64Image,
          {
            folder: "civicconnect/progress",
            resource_type: "image",
          }
        );

        imageUrl = uploadedImage.secure_url;
        publicId = uploadedImage.public_id;
      }

      complaint.progressUpdates.push({
        description: description.trim(),
        imageUrl,
        publicId,
        postedBy: req.officer._id,
        department: req.officer.department,
        isPublic: true,
        createdAt: new Date(),
      });

      await complaint.save();

      const updatedComplaint = await Incident.findById(complaint._id)
        .populate("progressUpdates.postedBy", "name");

      res.status(201).json({
        message: "Progress update posted successfully",
        progressUpdates: updatedComplaint.progressUpdates,
      });
    } catch (error) {
      console.error("Progress update error:", error);

      res.status(500).json({
        message: "Unable to post progress update",
        error: error.message,
      });
    }
  }
);


module.exports = router;
