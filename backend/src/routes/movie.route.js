const express = require("express");
const router = express.Router();

const protect = require("../middlewares/auth.middleware");
const adminOnly = require("../middlewares/admin.middleware");
const validate = require("../middlewares/validate.middleware");
const movieValidation = require("../validators/movie.validator");

const {
  addMovie,
  getMovies,
  updateMovie,
  deleteMovie,
  trending,
  search,
  details,
  trailer,
} = require("../controllers/movie.controller");

// Admin routes

// Add movie
router.post("/", protect, adminOnly, validate(movieValidation), addMovie);

// Get movies
router.get("/", protect, adminOnly, getMovies);

// Update movie
router.put("/:id", protect, adminOnly, updateMovie);

// Delete movie
router.delete("/:id", protect, adminOnly, deleteMovie);

// Public routes
router.get("/trending", trending);
router.get("/search", search);
router.get("/:id/trailer", trailer);
router.get("/:id", details);

module.exports = router;
