
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function createOfficer() {
  try {
    const { OFFICER_NAME, OFFICER_EMAIL, OFFICER_PASSWORD, OFFICER_DEPARTMENT } =
      process.env;

    if (
      !OFFICER_NAME ||
      !OFFICER_EMAIL ||
      !OFFICER_PASSWORD ||
      !OFFICER_DEPARTMENT
    ) {
      throw new Error("Please provide all officer details.");
    }

    if (OFFICER_PASSWORD.length < 8) {
      throw new Error("Password must contain at least 8 characters.");
    }

    await mongoose.connect(process.env.MONGO_URI);

    const email = OFFICER_EMAIL.toLowerCase().trim();

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log("An account with this email already exists.");
      return;
    }

    const hashedPassword = await bcrypt.hash(OFFICER_PASSWORD, 10);

    const officer = new User({
      name: OFFICER_NAME,
      email,
      password: hashedPassword,
      role: "officer",
      department: OFFICER_DEPARTMENT.trim(),
    });

    await officer.save();

    console.log("\nOfficer account created successfully!");
    console.log("Name:", officer.name);
    console.log("Email:", officer.email);
    console.log("Department:", officer.department);
    console.log("Role:", officer.role);
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

createOfficer();
