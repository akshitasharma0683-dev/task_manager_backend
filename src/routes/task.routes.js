const express = require("express");
const router = express.Router();

const taskController = require("../controllers/task.controller");
const { authenticateJWT } = require("../middleware/auth.middleware");

// Protect all task routes
router.use(authenticateJWT);

// Create task
router.post("/", taskController.createTask);

// Get all tasks
router.get("/", taskController.getTasks);

// Update task
router.put("/:id", taskController.updateTask);

// Delete task
router.delete("/:id", taskController.deleteTask);

module.exports = router;
