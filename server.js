const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// In-memory task array
let tasks = [
  { id: 1, title: "Sample Task", status: "pending" }
];

// Home route
app.get("/", (req, res) => res.send("✅ To-Do API Running (Local Array Version)"));

// Get all tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// Add new task
app.post("/tasks", (req, res) => {
  const { id, title, status } = req.body;

  // Prevent duplicate IDs
  if (tasks.some(task => task.id === id)) {
    return res.status(400).json({ msg: "Task with this ID already exists" });
  }

  tasks.push({ id, title, status });
  res.json({ msg: "Task added successfully" });
});

// Update task by ID
app.put("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(task => task.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ msg: "Task not found" });
  }

  tasks[taskIndex] = { ...tasks[taskIndex], ...req.body };
  res.json({ msg: "Task updated successfully" });
});

// Delete task by ID
app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = tasks.length;

  tasks = tasks.filter(task => task.id !== id);

  if (tasks.length === initialLength) {
    return res.status(404).json({ msg: "Task not found" });
  }

  res.json({ msg: "Task deleted successfully" });
});

// Start server
app.listen(3000, () => console.log("🚀 Server running on port 3000 (No DB)"));
