const mongoose = require("mongoose");

const PayslipSchema = new mongoose.Schema({
  payrollId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Payroll",
    required: true
  },
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee",
    required: true
  },
  month: {
    type: String,
    required: true
  },
  grossSalary: Number,
  lopAmount: Number,
  netPayable: Number,
  generatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Payslip", PayslipSchema);