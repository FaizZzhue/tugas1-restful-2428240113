const express = require("express");
const router = express.Router();
const cinemaController = require("../controllers/cinemaController");
const { wajibLogin, wajibRole } = require("../middlewares/authMiddleware");

router.get("/", cinemaController.getCinemas);
router.get("/:id", cinemaController.getCinemaById);
router.post("/", wajibLogin, wajibRole("user", "admin"), cinemaController.createCinema);
router.put("/:id", wajibLogin, wajibRole("user", "admin"), cinemaController.updateCinema);
router.delete("/:id", wajibLogin, wajibRole("admin"), cinemaController.deleteCinema);

module.exports = router;
