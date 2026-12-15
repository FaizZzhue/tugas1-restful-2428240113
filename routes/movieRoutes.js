const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movieController");
const { wajibLogin, wajibRole } = require("../middlewares/authMiddleware");

// GET /movies
router.get("/", movieController.getMovies);

// GET /movies/:id
router.get("/:id", movieController.getMovieById);

// POST /movies (user, admin)
router.post("/", wajibLogin, wajibRole("user", "admin"), movieController.createMovie);

// PUT /movies/:id (user, admin)
router.put("/:id", wajibLogin, wajibRole("user", "admin"), movieController.updateMovie);

// DELETE /movies/:id (khusus admin)
router.delete("/:id", wajibLogin, wajibRole("admin"), movieController.deleteMovie);

module.exports = router;
