const express = require("express");

const router = express.Router();

const ProjectController = require("../controllers/projectController");

router.get("/", ProjectController.getProjects);
router.post("/", ProjectController.addProject);
router.get("/:id", ProjectController.getProjectById);
router.put("/:id", ProjectController.updateProject);
module.exports = router;