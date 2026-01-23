const mongoose = require("mongoose");

const AttendanceSchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee" },
  month: String,
  totalWorkingDays: Number,
  presentDays: Number,
  overtimeHours: Number
});

module.exports = mongoose.model("Attendance", AttendanceSchema);
