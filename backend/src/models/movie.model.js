const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    movieId: {
      type: Number,
      required: true
    },

    poster: {
      type: String,
      default: "https://via.placeholder.com/300x450"
    },

    description: {
      type: String,
      default: "Description not available"
    },

    releaseDate: {
      type: String
    },

    trailer: {
      type: String,
      default: ""
    },

    genre: {
      type: String
    },

    category: {
      type: String
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Movie", movieSchema);