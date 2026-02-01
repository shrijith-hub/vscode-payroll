const Attendance = require("../models/Attendance");

exports.getAttendance = async (employeeId, month, year) => {
  try {
    // Fetch attendance records for the employee in the given month/year
    const attendance = await Attendance.findOne({
      employeeId: employeeId,
      month: month,
      year: year
    });

    if (!attendance) {
      // Default values if no attendance record exists
      return {
        totalWorkingDays: 30,
        presentDays: 0,
        absentDays: 30,
        halfDays: 0
      };
    }

    return {
      totalWorkingDays: attendance.totalWorkingDays || 30,
      presentDays: attendance.presentDays || 0,
      absentDays: attendance.absentDays || 0,
      halfDays: attendance.halfDays || 0
    };
  } catch (error) {
    console.error("Error fetching attendance:", error);
    // Return default values on error
    return {
      totalWorkingDays: 30,
      presentDays: 0,
      absentDays: 30,
      halfDays: 0
    };
  }
};

exports.calculateLop = (salary, attendance) => {
  if (!salary || !attendance) return 0;
  
  const perDaySalary = salary.grossSalary / attendance.totalWorkingDays;
  const lopDays = attendance.absentDays + (attendance.halfDays * 0.5); // Half days count as 0.5
  const lop = perDaySalary * lopDays;
  
  return Math.round(lop); // Return rounded LOP amount
};

exports.adjustSalaryForAttendance = async (employeeId, salary, month, year) => {
  try {
    // Fetch attendance data
    const attendance = await exports.getAttendance(employeeId, month, year);
    
    // Calculate LOP
    const lopAmount = exports.calculateLop(salary, attendance);
    
    // Return adjusted salary with LOP details
    return {
      ...salary,
      lopDeduction: lopAmount,
      attendanceDetails: attendance,
      adjustedGrossSalary: (salary.grossSalary - lopAmount),
      adjustedNetPayable: (salary.netPayable - lopAmount)
    };
  } catch (error) {
    console.error("Error adjusting salary for attendance:", error);
    return salary; // Return original salary if error
  }
};