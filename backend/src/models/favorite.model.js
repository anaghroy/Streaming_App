const mongoose = require("mongoose");

const favoriteSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    movieId: {
      type: Number,
      required: true
    },

    title: String,

    poster: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Favorite", favoriteSchema);