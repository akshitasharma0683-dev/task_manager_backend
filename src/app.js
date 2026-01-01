const express = require("express");
const app = express();
app.use(express.json());

// app.js (backend)
const cors = require("cors");
app.use(cors()); // Must be before routes

// Middleware
app.use(express.json());

// Import routes
const authRoutes = require("./routes/auth.routes");
const taskRoutes = require("./routes/task.routes");

// Use routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("API running");
});

module.exports = app;
