
const express = require("express");
const Profile = require("../models/Profile");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Get logged-in user's profile
router.get("/", authMiddleware, async (req, res) => {
  try {
    let profile = await Profile.findOne({ user: req.userId });

    if (!profile) {
      profile = await Profile.create({
        user: req.userId,
      });
    }

    res.status(200).json(profile);
  } catch (error) {
    console.error("Get Profile Error:", error);

    res.status(500).json({
      message: "Unable to fetch profile",
    });
  }
});

// Save or update profile
router.put("/", authMiddleware, async (req, res) => {
  try {
    const allowedFields = [
      "title",
      "bio",
      "image",
      "github",
      "linkedin",
      "resume",
      "skills",
      "template",
    ];

    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    if (
      updateData.template !== undefined &&
      ![1, 2, 3, 4].includes(Number(updateData.template))
    ) {
      return res.status(400).json({
        message: "Invalid template selected",
      });
    }

    if (updateData.template !== undefined) {
      updateData.template = Number(updateData.template);
    }

    const profile = await Profile.findOneAndUpdate(
      { user: req.userId },
      { $set: updateData },
      {
        returnDocument: "after",
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    res.status(200).json({
      message: "Profile saved successfully!",
      profile,
    });
  } catch (error) {
    console.error("Save Profile Error:", error);

    res.status(500).json({
      message: "Unable to save profile",
    });
  }
});

module.exports = router;
