const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173", process.env.FRONTEND_URL],
    credentials: true,
  }),
);
app.use(express.static("./public"));
app.use(cookieParser());

/**Routes */
const authRoute = require("./routes/auth.route");
const adminRoutes = require("./routes/admin.route");
const userRoutes = require("./routes/user.route");
const favoriteRoutes = require("./routes/favorite.route");
const watchHistoryRoutes = require("./routes/watchHistory.route");
const movieRoutes = require("./routes/movie.route");
const errorHandler = require("./middlewares/error.middleware")

app.use("/api/auth", authRoute);
app.use("/api/users", userRoutes);

app.use("/api/admin", adminRoutes);

app.use("/api/favorites", favoriteRoutes);
app.use("/api/history", watchHistoryRoutes);

app.use("/api/admin/movies", movieRoutes)
app.use("/api/movies", movieRoutes)

// Error handler
app.use(errorHandler)

/**Universal method */
app.use("*name", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "/public/index.html"));
});

module.exports = app;
