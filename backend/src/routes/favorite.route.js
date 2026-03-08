const express = require("express");
const router = express.Router();

const protect = require("../middlewares/auth.middleware");
const checkBan = require("../middlewares/checkBan.middleware");
const {
  addFavorite,
  getFavorites,
  removeFavorite,
} = require("../controllers/favorite.controller");

router.post("/", protect, checkBan, addFavorite);

router.get("/", protect, checkBan, getFavorites);

router.delete("/:movieId", protect, checkBan, removeFavorite);

module.exports = router;
