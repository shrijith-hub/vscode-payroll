const express = require("express");
const router = express.Router();
const controller = require("../controllers/salaryStructureController");
const { verifyToken, checkRole } = require("../middlewares/authMiddleware");

router.post("/", verifyToken, checkRole(["ADMIN", "HR"]), controller.createSalaryStructure);

module.exports = router;
