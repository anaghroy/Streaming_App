const TMDB_BASE_URL = "https://api.themoviedb.org/3";

const TMDB_HEADERS = {
  Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
  "Content-Type": "application/json"
};

module.exports = {
  TMDB_BASE_URL,
  TMDB_HEADERS
};