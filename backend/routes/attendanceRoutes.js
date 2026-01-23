const express = require("express");
const router = express.Router();
const {
  createAttendance,
  getAttendanceByEmployeeAndMonth
} = require("../controllers/attendanceController");

// Create / update attendance
router.post("/mark", createAttendance);

// Get attendance for payroll
router.get("/:employeeId/:month", getAttendanceByEmployeeAndMonth);

module.exports = router;