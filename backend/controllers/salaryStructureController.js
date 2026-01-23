const SalaryStructure = require("../models/SalaryStructure");
const { calculateSalary } = require("../services/salaryCalculator");

exports.createSalaryStructure = async (req, res) => {
  try {
    const { employeeId, earnings, deductions } = req.body;

    const { grossSalary, netSalary } =
      calculateSalary(earnings, deductions);

    const structure = await SalaryStructure.create({
      employeeId,
      earnings,
      deductions,
      grossSalary,
      netSalary
    });

    res.status(201).json(structure);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
