import { markAttendance } from "../services/attendanceService";

const submitAttendance = async () => {
  await markAttendance({
    employeeId,
    month: "January-2026",
    totalWorkingDays: 26,
    presentDays: 24,
    lopDays: 2,
    overtimeHours: 5
  });

  alert("Attendance marked");
};
