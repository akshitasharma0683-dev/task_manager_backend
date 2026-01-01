const express = require("express");
const router = express.Router();
const controller = require("../controllers/auth.controller");

// Register
router.post("/register", controller.register);

// Login
router.post("/login", controller.login);

module.exports = router;

router.get("/health", async (req, res) => {
  try {
    const pool = require("../config/db");
    const [rows] = await pool.execute("SELECT 1");
    res.json({ status: "ok", db: "connected" });
  } catch (err) {
    console.error("DB HEALTH ERROR:", err);
    res.status(500).json({
      status: "fail",
      error: err.message,
      code: err.code,
    });
  }
});
