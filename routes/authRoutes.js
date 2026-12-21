const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { wajibLogin } = require("../middlewares/authMiddleware");

router.post("/register", authController.register);
router.post("/login", authController.login);
router.get("/me", wajibLogin, authController.me);
router.put("/me", wajibLogin, authController.updateMe);
router.put("/password", wajibLogin, authController.changePassword);

module.exports = router;
