const express = require("express");
const router = express.Router();
const {
  generatePayslip,
  getPayslipByPayrollId
} = require("../controllers/PayslipController");

// Create payslip
router.post("/generate", generatePayslip);

// Get payslip by payroll ID
router.get("/:payrollId", getPayslipByPayrollId);

module.exports = router;