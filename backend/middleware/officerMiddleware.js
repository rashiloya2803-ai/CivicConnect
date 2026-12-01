
const User = require("../models/User");

const officerMiddleware = async (req, res, next) => {
  try {
    if (!req.user || req.user.role !== "officer") {
      return res.status(403).json({
        message: "Access denied. Department officers only.",
      });
    }

    const officer = await User.findById(req.user.id).select(
      "-password"
    );

    if (!officer || officer.role !== "officer") {
      return res.status(403).json({
        message: "Officer account not found.",
      });
    }

    if (!officer.department) {
      return res.status(403).json({
        message: "No department has been assigned to your account.",
      });
    }

    req.officer = officer;

    next();
  } catch (error) {
    return res.status(500).json({
      message: "Officer authorization failed.",
    });
  }
};

module.exports = officerMiddleware;