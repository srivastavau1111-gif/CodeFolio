
const express = require("express");
const User = require("../models/User");
const Profile = require("../models/Profile");
const Project = require("../models/Project");

const router = express.Router();

function createSlug(name) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Get public portfolio
router.get("/:username", async (req, res) => {
  try {
    const username = req.params.username.toLowerCase();

    const users = await User.find({}, "_id name");

    const user = users.find(
      (item) => createSlug(item.name) === username
    );

    if (!user) {
      return res.status(404).json({
        message: "Portfolio not found",
      });
    }

    const [profile, projects] = await Promise.all([
      Profile.findOne({ user: user._id }),
      Project.find({ user: user._id }).sort({ createdAt: -1 }),
    ]);

    res.status(200).json({
      profile: {
        name: user.name,
        title: profile?.title || "",
        bio: profile?.bio || "",
        image: profile?.image || "",
        github: profile?.github || "",
        linkedin: profile?.linkedin || "",
        resume: profile?.resume || "",
        skills: profile?.skills || [],
        template: profile?.template || 1,
      },
      projects,
    });
  } catch (error) {
    console.error("Public Portfolio Error:", error);

    res.status(500).json({
      message: "Unable to load portfolio",
    });
  }
});

module.exports = router;
