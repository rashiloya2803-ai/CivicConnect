
const express = require("express");
const authRoutes = require("./routes/authRoutes");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
require("dotenv").config();

const incidentRoutes = require("./routes/incidentRoutes");
const contactRoutes = require("./routes/contactRoutes");
const officerRoutes = require("./routes/officerRoutes");
const rtiRoutes = require("./routes/rtiRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const checkComplaintEscalations = require("./services/escalationService");
const app = express();

// Secure HTTP headers
app.use(helmet());

// Allow only approved frontend origins
const allowedOrigins = [
  process.env.FRONTEND_URL,
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:5175",
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
  })
);

app.use(express.json());

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("CivicConnect Backend is running!");
});

app.use("/api/incidents", incidentRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/officer", officerRoutes);
app.use("/api/rti", rtiRoutes);
app.use("/api/notifications", notificationRoutes);
// Centralized Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
});
const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Atlas connected successfully!");
    // Run escalation check once when the server starts
checkComplaintEscalations();

// Repeat the check every hour
setInterval(() => {
  checkComplaintEscalations();
}, 60 * 60 * 1000);

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Error connecting to MongoDB:", error.message);
  }
}

startServer();
