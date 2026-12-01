
const mongoose = require("mongoose");

const rtiApplicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    referenceNumber: {
      type: String,
      required: true,
      trim: true,
    },

    department: {
      type: String,
      required: true,
      trim: true,
    },

    submissionDate: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "Submitted",
        "Awaiting Response",
        "Response Received",
        "Closed",
      ],
      default: "Submitted",
    },

    language: {
      type: String,
      enum: ["English", "Hindi"],
      default: "English",
    },

    draftContent: {
      type: String,
      default: "",
    },

    acknowledgementFile: {
      fileName: String,
      originalName: String,
      mimeType: String,
    },

    applicationFile: {
      fileName: String,
      originalName: String,
      mimeType: String,
    },

    expectedResponseDate: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "RTIApplication",
  rtiApplicationSchema
);
