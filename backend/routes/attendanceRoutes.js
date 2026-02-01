const express = require("express");
const router = express.Router();
const {
  createAttendance,
  getAttendanceByEmployeeAndMonth
} = require("../controllers/attendanceController");

const { verifyToken, checkRole } = require("../middlewares/authMiddleware");

// Create / update attendance
router.post("/mark", verifyToken, checkRole(["ADMIN", "HR", "MANAGER"]), createAttendance);

// Get attendance for payroll
router.get("/:employeeId/:month", verifyToken, getAttendanceByEmployeeAndMonth);

module.exports = router;