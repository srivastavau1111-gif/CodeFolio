
const express = require("express");
const Project = require("../models/Project");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Get all projects of logged-in user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const projects = await Project.find({
      user: req.userId,
    }).sort({ createdAt: -1 });

    res.status(200).json(projects);
  } catch (error) {
    console.error("Get Projects Error:", error);
    res.status(500).json({
      message: "Unable to fetch projects",
    });
  }
});

// Add new project
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, description, technologies, link } = req.body;

    if (!title?.trim() || !description?.trim()) {
      return res.status(400).json({
        message: "Project title and description are required",
      });
    }

    const project = await Project.create({
      user: req.userId,
      title,
      description,
      technologies,
      link,
    });

    res.status(201).json({
      message: "Project added successfully!",
      project,
    });
  } catch (error) {
    console.error("Add Project Error:", error);
    res.status(500).json({
      message: "Unable to add project",
    });
  }
});

// Update project
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { title, description, technologies, link } = req.body;

    const project = await Project.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.userId,
      },
      {
        title,
        description,
        technologies,
        link,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    res.status(200).json({
      message: "Project updated successfully!",
      project,
    });
  } catch (error) {
    console.error("Update Project Error:", error);
    res.status(500).json({
      message: "Unable to update project",
    });
  }
});

// Delete project
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const project = await Project.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    res.status(200).json({
      message: "Project deleted successfully!",
    });
  } catch (error) {
    console.error("Delete Project Error:", error);
    res.status(500).json({
      message: "Unable to delete project",
    });
  }
});

module.exports = router;
