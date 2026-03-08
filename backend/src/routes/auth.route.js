const express = require("express");
const router = express.Router();

const { register, login, logout, getMe } = require("../controllers/auth.controller");
const protect = require("../middlewares/auth.middleware")

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getMe);
router.post("/logout", logout);

module.exports = router;