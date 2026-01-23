const Payslip = require("../models/Payslip");

exports.generatePayslip = async (req, res) => {
  try {
    const {
      payrollId,
      employeeId,
      month,
      grossSalary,
      lopAmount,
      netPayable
    } = req.body;

    const payslip = await Payslip.create({
      payrollId,
      employeeId,
      month,
      grossSalary,
      lopAmount,
      netPayable
    });

    res.status(201).json({
      message: "Payslip generated successfully",
      payslip
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getPayslipByPayrollId = async (req, res) => {
  try {
    const payslip = await Payslip.findOne({
      payrollId: req.params.payrollId
    });

    if (!payslip) {
      return res.status(404).json({ message: "Payslip not found" });
    }

    res.json(payslip);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};