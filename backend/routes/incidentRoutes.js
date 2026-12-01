
const express = require("express");
const router = express.Router();

const Incident = require("../models/Incident");
const authMiddleware = require("../middleware/authMiddleware");

// GET all incidents (Public)
router.get("/", async (req, res) => {
  try {
    const incidents = await Incident.find()
      .populate("submittedBy", "name email")
      .populate("progressUpdates.postedBy", "name")
      .sort({ createdAt: -1 });
    
    res.json(incidents);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// GET complaint locations for the public complaint map
router.get("/map-data", async (req, res) => {
  try {
    const incidents = await Incident.find({
      latitude: { $ne: null },
      longitude: { $ne: null },
    }).select("latitude longitude category status location department -_id");

    res.json(incidents);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// GET complaints submitted by logged-in citizen
router.get("/mine", authMiddleware, async (req, res) => {
  try {
    const incidents = await Incident.find({
      submittedBy: req.user.id,
    }).sort({ createdAt: -1 });

    res.json(incidents);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

 // LIKE / UNLIKE an incident
router.post("/:id/like", authMiddleware, async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id);

    if (!incident) {
      return res.status(404).json({
        message: "Incident not found",
      });
    }

    const userId = req.user.id.toString();

    const alreadyLiked = incident.likedBy.some(
      (id) => id.toString() === userId
    );

    if (alreadyLiked) {
      // Remove the user's like
      incident.likedBy = incident.likedBy.filter(
        (id) => id.toString() !== userId
      );
    } else {
      // Add the user's like
      incident.likedBy.push(userId);
    }

    // Update the total like count
    incident.likes = incident.likedBy.length;

    await incident.save();

    res.json({
      message: alreadyLiked ? "Like removed" : "Incident liked",
      likes: incident.likes,
      likedBy: incident.likedBy,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// POST a new incident (Login Required)
router.post("/", authMiddleware, async (req, res) => {
  try {
    const incident = new Incident({
      ...req.body,
      submittedBy: req.user.id,
    });

    const savedIncident = await incident.save();

    res.status(201).json(savedIncident);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});
const adminMiddleware = require("../middleware/adminMiddleware");

// ADMIN: Update complaint status and department
router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    try {
      const { status, department } = req.body;

      const allowedStatuses = [
        "Pending",
        "In Progress",
        "Resolved",
      ];

      if (status && !allowedStatuses.includes(status)) {
        return res.status(400).json({
          message: "Invalid complaint status",
        });
      }

      const incident = await Incident.findById(req.params.id);

      if (!incident) {
        return res.status(404).json({
          message: "Incident not found",
        });
      }

      if (status) {
        incident.status = status;
      }

      if (department) {
        incident.department = department;
      }

      await incident.save();

      res.json({
        message: "Complaint updated successfully",
        incident,
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  }
);

module.exports = router;
