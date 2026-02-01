const express = require("express");
const router = express.Router();

const {
  runPayroll,
  getAllPayruns,
  getPayrunById,
  createPayrun,
  addEmployeeToPayrun,
  processPayrun,
  approvePayrun,
  lockPayrun,
  generateBankTransferFile,
  generateBankTransferCSV
} = require("../controllers/payrollController");

const { verifyToken, checkRole } = require("../middlewares/authMiddleware");

// Legacy single employee payroll
router.post("/run", verifyToken, checkRole(["ADMIN", "HR", "MANAGER"]), runPayroll);

// Payrun management endpoints
router.get("/payruns", verifyToken, getAllPayruns);
router.get("/payruns/:id", verifyToken, getPayrunById);
router.post("/payruns", verifyToken, checkRole(["ADMIN", "HR"]), createPayrun);
router.post("/payruns/:id/add-employee", verifyToken, checkRole(["ADMIN", "HR"]), addEmployeeToPayrun);
router.post("/payruns/:id/process", verifyToken, checkRole(["ADMIN", "HR"]), processPayrun);
router.post("/payruns/:id/approve", verifyToken, checkRole(["ADMIN", "MANAGER"]), approvePayrun);
router.post("/payruns/:id/lock", verifyToken, checkRole(["ADMIN", "MANAGER"]), lockPayrun);

// Bank transfer file generation
router.get("/payruns/:payrunId/bank-transfer", verifyToken, checkRole(["ADMIN", "HR"]), generateBankTransferFile);
router.get("/payruns/:payrunId/bank-transfer-csv", verifyToken, checkRole(["ADMIN", "HR"]), generateBankTransferCSV);

module.exports = router;