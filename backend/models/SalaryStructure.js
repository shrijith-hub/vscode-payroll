const mongoose = require("mongoose");

const SalaryStructureSchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },

  earnings: {
    basic: Number,
    hra: Number,
    allowances: Number
  },

  deductions: {
    pf: Number,
    esi: Number,
    tax: Number
  },

  grossSalary: Number,
  netSalary: Number,

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("SalaryStructure", SalaryStructureSchema);
