const express = require("express");
const {
  registerUser,
  loginUser,
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../config/upload");

const { parseResume, githubAnalysis } = require("../services/aiService");
const { calculateEmployability } = require("../utils/scoring");
const { calculateRoleReadiness } = require("../utils/roleReadiness");
const { getSkillGaps } = require("../utils/skillGap");

const router = express.Router();

/* ================= AUTH ================= */

router.post("/register", registerUser);
router.post("/login", loginUser);

/* ================= PROFILE ================= */

// Get logged-in user profile
router.get("/profile", protect, (req, res) => {
  res.json(req.user);
});

// Update profile (resume + github + skills)
router.put(
  "/profile",
  protect,
  upload.single("resume"),
  async (req, res) => {
    try {
      const user = req.user;

      user.githubUsername = req.body.githubUsername || user.githubUsername;

      if (req.body.skills) {
        user.skills = req.body.skills.split(",");
      }

      if (req.file) {
        user.resume = req.file.path;
      }

      const updatedUser = await user.save();
      res.json(updatedUser);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

/* ================= AI ANALYSIS ================= */

router.post("/analyze", protect, async (req, res) => {
  try {
    const user = req.user;

    if (!user.resume || !user.githubUsername) {
      return res.status(400).json({
        message: "Resume or GitHub username not provided",
      });
    }

    // 1️⃣ Call Python AI services
    const resumeData = await parseResume(user.resume);
    const githubData = await githubAnalysis(user.githubUsername);

    // 2️⃣ Employability score
    const employabilityScore = calculateEmployability({
      resumeChars: resumeData.characters,
      repoCount: githubData.repo_count,
      skillsCount: user.skills.length,
    });

    // 3️⃣ Role readiness + skill gaps
    const roleReadiness = calculateRoleReadiness({
      resumeChars: resumeData.characters,
      githubRepos: githubData.repo_count,
      skills: user.skills,
    });

    const skillGaps = getSkillGaps(user.skills);

    // 4️⃣ Save AI results ONCE
    user.aiAnalysis = {
      resumeScore: resumeData.characters,
      githubScore: githubData.repo_count,
      employabilityScore,
      detectedSkills: githubData.languages,
      repoCount: githubData.repo_count,
      roleReadiness,
      skillGaps,
    };

    await user.save();

    // 5️⃣ Response
    res.json({
      employabilityScore,
      roleReadiness,
      skillGaps,
      github: githubData,
      resume: resumeData,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
