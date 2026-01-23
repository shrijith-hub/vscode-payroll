const express = require("express");
const router = express.Router();
const controller = require("../controllers/salaryStructureController");
const auth = require("../middlewares/authMiddleware");

router.post("/", auth("HR_ADMIN"), controller.createSalaryStructure);

module.exports = router;
