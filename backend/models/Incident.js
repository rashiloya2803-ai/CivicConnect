
const mongoose = require("mongoose");

const statusHistorySchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved", "Rejected"],
      required: true,
    },

    department: {
      type: String,
      default: "Unassigned",
    },

    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    remarks: {
      type: String,
      trim: true,
      default: "",
    },

    changedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

// Visual Complaint Progress Updates
const progressUpdateSchema = new mongoose.Schema({
  description: {
    type: String,
    required: true,
    trim: true,
  },

  imageUrl: {
    type: String,
    default: "",
  },

  publicId: {
    type: String,
    default: "",
  },

  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  department: {
    type: String,
    default: "Unassigned",
  },

  isPublic: {
    type: Boolean,
    default: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    latitude: {
      type: Number,
      default: null,
    },

    longitude: {
      type: Number,
      default: null,
    },

    submittedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    likes: {
      type: Number,
      default: 0,
    },

    likedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved", "Rejected"],
      default: "Pending",
    },

    department: {
      type: String,
      default: "Unassigned",
    },

    resolutionDetails: {
      type: String,
      trim: true,
      default: "",
    },

    // Automatic Complaint Escalation
    escalationLevel: {
      type: Number,
      default: 0,
    },

    isEscalated: {
      type: Boolean,
      default: false,
    },

    lastEscalationAt: {
      type: Date,
      default: null,
    },

    lastReminderAt: {
      type: Date,
      default: null,
    },

    statusHistory: {
      type: [statusHistorySchema],
      default: [],
    },

    // Visual Complaint Progress Tracking
    progressUpdates: {
      type: [progressUpdateSchema],
      default: [],
    },
  },
  { timestamps: true }
);

const Incident = mongoose.model("Incident", incidentSchema);

module.exports = Incident;
