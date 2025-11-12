const Task = require("../models/task_schema");

// Create a new task
const createTask = async (taskData) => {
  try {
    const newTask = new Task(taskData);
    await newTask.save();
    return newTask;
  } catch (error) {
    throw new Error("Error creating task: " + error.message);
  }
};

// Get all tasks
const getAllTasks = async () => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    return tasks;
  } catch (error) {
    throw new Error("Error fetching tasks: " + error.message);
  }
};

// Get single task by ID
const getTaskById = async (taskId) => {
  try {
    const task = await Task.findById(taskId);
    if (!task) throw new Error("Task not found");
    return task;
  } catch (error) {
    throw new Error("Error fetching task: " + error.message);
  }
};

// Update a task by ID
const updateTask = async (taskId, updateData) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(taskId, updateData, { new: true });
    if (!updatedTask) throw new Error("Task not found");
    return updatedTask;
  } catch (error) {
    throw new Error("Error updating task: " + error.message);
  }
};

// Delete a task by ID
const deleteTask = async (taskId) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(taskId);
    if (!deletedTask) throw new Error("Task not found");
    return deletedTask;
  } catch (error) {
    throw new Error("Error deleting task: " + error.message);
  }
};

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
