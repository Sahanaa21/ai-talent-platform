const express = require("express");
const User = require("../models/User");
const { protect } = require("../middleware/authMiddleware");
const { findPartners } = require("../utils/partnerMatch");
const router = express.Router();

// Discover talent (same college for now)
router.get("/discover", protect, async (req, res) => {
  try {
    const users = await User.find({ role: "student" })
      .select("name skills aiAnalysis githubUsername")
      .lean();

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
router.get("/partners", protect, async (req, res) => {
  try {
    const students = await User.find({ role: "student" });
    const matches = findPartners(req.user, students);
    res.json(matches.slice(0, 5)); // top 5
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
