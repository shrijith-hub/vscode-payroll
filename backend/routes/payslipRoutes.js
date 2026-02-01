const express = require("express");
const router = express.Router();
const {
  generatePayslip,
  getPayslipByPayrollId
} = require("../controllers/PayslipController");

const { verifyToken, checkRole } = require("../middlewares/authMiddleware");

// Create payslip
router.post("/generate", verifyToken, checkRole(["ADMIN", "HR"]), generatePayslip);

// Get payslip by payroll ID
router.get("/:payrollId", verifyToken, getPayslipByPayrollId);

module.exports = router;