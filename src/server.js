require("dotenv").config();
const app = require("./app");
const pool = require("./config/db");

(async () => {
  try {
    const [rows] = await pool.execute("SELECT 1");
    console.log("MySQL connected successfully");
  } catch (err) {
    console.error("MySQL connection failed:", err.message);
  }
})();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
