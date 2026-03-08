const Movie = require("../models/movie.model");
const History = require("../models/watchHistory.model")
const {
  getTrendingMovies,
  searchMovies,
  getMovieDetails,
  getMovieTrailer,
} = require("../services/tmdb.service");



// Add movie
const addMovie = async (req, res, next) => {
  try {
    const movie = await Movie.create(req.body);

    res.status(201).json({
      message: "Movie added successfully",
      movie,
    });
  } catch (error) {
    next(error);
  }
};

// Get movies
const getMovies = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;

    const skip = (page - 1) * limit;

    const movies = await Movie.find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const totalMovies = await Movie.countDocuments();

    res.json({
      page,
      totalPages: Math.ceil(totalMovies / limit),
      totalMovies,
      movies,
    });
  } catch (error) {
    next(error);
  }
};

// Update movie
const updateMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.json({
      message: "Movie updated",
      movie,
    });
  } catch (error) {
    next(error);
  }
};

// Delete movie
const deleteMovie = async (req, res, next) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);

    res.json({
      message: "Movie deleted",
    });
  } catch (error) {
    next(error);
  }
};

const trending = async (req, res, next) => {
  try {
    const data = await getTrendingMovies();
    res.json(data.results);
  } catch (error) {
    next(error);
  }
};

const search = async (req, res, next) => {
  try {
    const query = req.query.q;
    const data = await searchMovies(query);

    res.json(data.results);
  } catch (error) {
    next(error);
  }
};

const details = async (req, res, next) => {
  try {
    const movie = await getMovieDetails(req.params.id);

    if (req.user) {
      await History.findOneAndUpdate(
        {
          userId: req.user.id,
          movieId: movie.id
        },
        {
          title: movie.title,
          poster: movie.poster_path,
          updatedAt: new Date()
        },
        {
          upsert: true
        }
      );
    }

    res.json(movie);

  } catch (error) {
    next(error);
  }
};

const trailer = async (req, res, next) => {
  try {
    const data = await getMovieTrailer(req.params.id);
    res.json(data.results);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addMovie,
  getMovies,
  updateMovie,
  deleteMovie,
  trending,
  search,
  details,
  trailer,
};
