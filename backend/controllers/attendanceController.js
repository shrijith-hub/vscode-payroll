const Attendance = require("../models/Attendance");
const mongoose = require("mongoose");

/**
 * CREATE or UPDATE attendance (HR/Admin)
 * POST /api/attendance/mark
 */
exports.createAttendance = async (req, res) => {
  try {
    const {
      employeeId,
      month,
      totalWorkingDays,
      presentDays,
      lopDays,
      overtimeHours
    } = req.body;

    // Basic validation
    if (!employeeId || !month) {
      return res.status(400).json({
        message: "employeeId and month are required"
      });
    }

    if (!mongoose.Types.ObjectId.isValid(employeeId)) {
      return res.status(400).json({
        message: "Invalid employeeId"
      });
    }

    // Check if attendance already exists for this employee + month
    let attendance = await Attendance.findOne({ employeeId, month });

    if (attendance) {
      // Update existing attendance
      attendance.totalWorkingDays = totalWorkingDays;
      attendance.presentDays = presentDays;
      attendance.lopDays = lopDays;
      attendance.overtimeHours = overtimeHours;

      await attendance.save();

      return res.status(200).json({
        message: "Attendance updated successfully",
        attendance
      });
    }

    // Create new attendance
    attendance = await Attendance.create({
      employeeId,
      month,
      totalWorkingDays,
      presentDays,
      lopDays,
      overtimeHours
    });

    res.status(201).json({
      message: "Attendance marked successfully",
      attendance
    });

  } catch (error) {
    console.error("Attendance Error:", error);
    res.status(500).json({
      message: "Server error while marking attendance"
    });
  }
};

/**
 * GET attendance by employee & month (used by Payroll)
 * GET /api/attendance/:employeeId/:month
 */
exports.getAttendanceByEmployeeAndMonth = async (req, res) => {
  try {
    const { employeeId, month } = req.params;

    if (!mongoose.Types.ObjectId.isValid(employeeId)) {
      return res.status(400).json({
        message: "Invalid employeeId"
      });
    }

    const attendance = await Attendance.findOne({ employeeId, month });

    if (!attendance) {
      return res.status(404).json({
        message: "Attendance not found"
      });
    }

    res.status(200).json(attendance);

  } catch (error) {
    console.error("Fetch Attendance Error:", error);
    res.status(500).json({
      message: "Server error while fetching attendance"
    });
  }
};