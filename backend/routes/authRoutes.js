const express = require("express");
const router = express.Router();
const { login, register, getCurrentUser, verifyToken } = require("../controllers/authController");
const { verifyToken: verifyTokenMiddleware, checkRole } = require("../middlewares/authMiddleware");

// Public routes
router.post("/login", login);
router.post("/register", verifyTokenMiddleware, checkRole(["ADMIN"]), register);

// Protected routes
router.get("/me", verifyTokenMiddleware, getCurrentUser);
router.get("/verify", verifyTokenMiddleware, verifyToken);

module.exports = router;
