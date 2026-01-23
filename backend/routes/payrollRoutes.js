const express = require("express");
const router = express.Router();

const { runPayroll } = require("../controllers/payrollController");

router.post("/run", runPayroll);

module.exports = router;