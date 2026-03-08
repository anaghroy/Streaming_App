const express = require("express");
const router = express.Router();

const protect = require("../middlewares/auth.middleware");
const adminOnly = require("../middlewares/admin.middleware");

const {  getUsers, deleteUser, banUser } = require("../controllers/admin.controller");

// Get all users
router.get("/users", protect, adminOnly, getUsers);

// Ban / Unban user
router.patch("/users/:id/ban", protect, adminOnly, banUser);

// Delete user (Admin only)
router.delete("/users/:id", protect, adminOnly, deleteUser);

module.exports = router;