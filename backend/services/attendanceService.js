exports.getAttendance = async (employeeId, month) => {
  return {
    totalWorkingDays: 30,
    presentDays: 28
  };
};

exports.calculateLop = (salary, attendance) => {
  const perDaySalary = salary.grossSalary / attendance.totalWorkingDays;
  const lopDays = attendance.totalWorkingDays - attendance.presentDays;
  return perDaySalary * lopDays;
};