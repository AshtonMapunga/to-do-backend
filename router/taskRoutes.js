const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");

// Create task
router.post("/create", taskController.createTask);

// Get all tasks
router.get("/getall", taskController.getAllTasks);

// Get single task by ID
router.get("/get/:taskId", taskController.getTaskById);

// Update task by ID
router.put("/update/:taskId", taskController.updateTask);

// Delete task by ID
router.delete("/delete/:taskId", taskController.deleteTask);

module.exports = router;
