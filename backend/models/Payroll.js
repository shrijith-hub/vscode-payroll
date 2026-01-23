const mongoose = require("mongoose");

const PayrollSchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee" },
  month: String,
  grossSalary: Number,
  lopAmount: Number,
  netPayable: Number,
  status: {
    type: String,
    enum: ["PROCESSED", "APPROVED", "LOCKED"],
    default: "PROCESSED"
  }
});

module.exports = mongoose.model("Payroll", PayrollSchema);

