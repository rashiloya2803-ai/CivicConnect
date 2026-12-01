require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const adminEmail = "admin@civicconnect.com";
    const adminPassword = "civicconnect3";

    const existingAdmin = await User.findOne({ email: adminEmail });

    if (existingAdmin) {
      console.log("An account with this email already exists.");
      return;
    }

    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    const admin = new User({
      name: "CivicConnect Admin",
      email: adminEmail,
      password: hashedPassword,
      role: "admin",
    });

    await admin.save();

    console.log("Admin account created successfully!");
    console.log("Email:", adminEmail);
  } catch (error) {
    console.error("Error creating Admin:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

createAdmin();