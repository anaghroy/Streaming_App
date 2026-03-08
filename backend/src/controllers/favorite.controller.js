const Favorite = require("../models/favorite.model");

// Add movie to favorites
const addFavorite = async (req, res) => {
  try {
    const { movieId, title, poster } = req.body;

    const existing = await Favorite.findOne({
      userId: req.user.id,
      movieId
    });

    if (existing) {
      return res.status(400).json({
        message: "Movie already in favorites"
      });
    }

    const favorite = await Favorite.create({
      userId: req.user.id,
      movieId,
      title,
      poster
    });

    res.status(201).json({
      message: "Added to favorites",
      favorite
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Get all favorites
const getFavorites = async (req, res) => {
  try {

    const favorites = await Favorite.find({
      userId: req.user.id
    });

    res.json(favorites);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Remove from favorites
const removeFavorite = async (req, res) => {
  try {

    await Favorite.findOneAndDelete({
      userId: req.user.id,
      movieId: req.params.movieId
    });

    res.json({
      message: "Removed from favorites"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = {
  addFavorite,
  getFavorites,
  removeFavorite
};