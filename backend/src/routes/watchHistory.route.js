const express = require("express");
const router = express.Router();

const protect = require("../middlewares/auth.middleware");
const checkBan = require("../middlewares/checkBan.middleware");

const {
  addHistory,
  getHistory,
  clearHistory,
} = require("../controllers/watchHistory.controller");

// Add to history
router.post("/", protect, checkBan, addHistory);

// Get history
router.get("/", protect, checkBan, getHistory);

// Clear history
router.delete("/", protect, checkBan, clearHistory);

module.exports = router;
