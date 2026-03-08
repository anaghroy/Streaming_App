const History = require("../models/watchHistory.model");

// Add movie to watch history
const addHistory = async (req, res, next) => {
  try {
    const { movieId, title, poster } = req.body;

    const existing = await History.findOne({
      userId: req.user.id,
      movieId,
    });

    if (existing) {
      existing.updatedAt = new Date();
      await existing.save();

      // Keep only latest 50 times
      await History.find({ userId: req.user.id })
        .sort({ updatedAt: -1 })
        .skip(50)
        .deleteMany();

      return res.json({
        message: "History updated",
        existing,
      });
    }

    const history = await History.create({
      userId: req.user.id,
      movieId,
      title,
      poster,
    });

    res.status(201).json({
      message: "Added to watch history",
      history,
    });
  } catch (error) {
    next(error);
  }
};

// Get watch history
const getHistory = async (req, res, next) => {
  try {
    const history = await History.find({ userId: req.user.id }).sort({
      updatedAt: -1,
    });

    res.json(history);
  } catch (error) {
    next(error);
  }
};

// Clear watch history
const clearHistory = async (req, res, next) => {
  try {
    await History.deleteMany({
      userId: req.user.id,
    });

    res.json({
      message: "Watch history cleared",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addHistory,
  getHistory,
  clearHistory,
};
