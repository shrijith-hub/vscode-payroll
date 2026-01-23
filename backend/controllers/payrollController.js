const Payroll = require("../models/Payroll");
const SalaryStructure = require("../models/SalaryStructure");

const {
  getAttendance,
  calculateLop
} = require("../services/attendanceService");

exports.runPayroll = async (req, res) => {
  try {
    const { employeeId, month } = req.body;

    const salary = await SalaryStructure.findOne({ employeeId });
    if (!salary) {
      return res.status(404).json({ error: "Salary structure not found" });
    }

    const attendance = await getAttendance(employeeId, month);
    const lopAmount = calculateLop(salary, attendance);

    const netPayable = salary.grossSalary - lopAmount;

    const payroll = new Payroll({
      employeeId,
      month,
      grossSalary: salary.grossSalary,
      lopAmount,
      netPayable,
      status: "PROCESSED"
    });

    await payroll.save();

    res.status(201).json(payroll);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};