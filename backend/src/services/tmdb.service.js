const { TMDB_BASE_URL, TMDB_HEADERS } = require("../config/tmdb");
const fetchData = require("../utils/fetch");

const getTrendingMovies = async () => {
  const url = `${TMDB_BASE_URL}/trending/movie/week`;

  return fetchData(url, {
    headers: TMDB_HEADERS,
  });
};

const searchMovies = async (query) => {
  const url = `${TMDB_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`;

  return fetchData(url, {
    headers: TMDB_HEADERS,
  });
};

const getMovieDetails = async (id) => {
  const url = `${TMDB_BASE_URL}/movie/${id}`;

  return fetchData(url, {
    headers: TMDB_HEADERS,
  });
};

const getMovieTrailer = async (id) => {
  const url = `${TMDB_BASE_URL}/movie/${id}/videos`;

  return fetchData(url, {
    headers: TMDB_HEADERS,
  });
};

module.exports = {
  getTrendingMovies,
  searchMovies,
  getMovieDetails,
  getMovieTrailer,
};
