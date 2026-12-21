const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const logger = require("./middlewares/logger");
const authRoutes = require("./routes/authRoutes");
const movieRoutes = require("./routes/movieRoutes");
const cinemaRoutes = require("./routes/cinemaRoutes");
const connectDatabase = require("./config/database");
const { notFoundHandler, errorHandler } = require("./middlewares/errorHandler");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",").map((s) => s.trim()).filter(Boolean)
  : true;

app.use(cors({ origin: allowedOrigins }));
app.use(logger);
app.use(express.json());

// Pastikan MongoDB terhubung sebelum melayani endpoint database (penting untuk Vercel Serverless)
const ensureDatabase = async (req, res, next) => {
  try {
    await connectDatabase();
    return next();
  } catch (error) {
    return next(error);
  }
};

app.get("/", (req, res) => {
  res.status(200).json({
    nama: "Achmad Faiz Yudha Ramadhan",
    npm: "2428240113",
    topik: 9,
    topikNama: "Bioskop - Film",
    database: "MongoDB",
    resource: ["/auth", "/movies", "/cinemas"],
    endpoints: [
      "POST /auth/register",
      "POST /auth/login",
      "GET /auth/me",
      "PUT /auth/me",
      "PUT /auth/password",
      "GET /movies (filtering, pagination, sorting, projection)",
      "GET /movies/:id",
      "POST /movies (user, admin)",
      "PUT /movies/:id (user, admin)",
      "DELETE /movies/:id (admin)",
      "GET /cinemas",
      "GET /cinemas/:id",
      "POST /cinemas (user, admin)",
      "PUT /cinemas/:id (user, admin)",
      "DELETE /cinemas/:id (admin)",
    ],
  });
});

app.use("/auth", ensureDatabase, authRoutes);
app.use("/movies", ensureDatabase, movieRoutes);
app.use("/cinemas", ensureDatabase, cinemaRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

if (require.main === module) {
  connectDatabase()
    .then(() => {
      app.listen(PORT, () => console.log(`Server berjalan di http://localhost:${PORT}`));
    })
    .catch((error) => {
      console.error("Gagal menghubungkan MongoDB:", error.message);
      process.exit(1);
    });
}

module.exports = app;
