const mongoose = require("mongoose");

const PayrollRunSchema = new mongoose.Schema({
  name: { type: String, required: true },
  month: { type: String, required: true },
  year: { type: Number, required: true },
  createdDate: { type: Date, default: Date.now },
  processedDate: Date,
  approvedDate: Date,
  lockedDate: Date,
  status: {
    type: String,
    enum: ["DRAFT", "PROCESSED", "APPROVED", "LOCKED"],
    default: "DRAFT"
  },
  approvedBy: { type: String },
  payrollEntries: [{ type: mongoose.Schema.Types.ObjectId, ref: "PayrollEntry" }],
  totalGross: Number,
  totalDeductions: Number,
  totalNetPayable: Number,
  notes: String
});

const PayrollEntrySchema = new mongoose.Schema({
  payrollRunId: { type: mongoose.Schema.Types.ObjectId, ref: "PayrollRun" },
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee" },
  employeeName: String,
  basicSalary: Number,
  hra: Number,
  allowances: Number,
  grossSalary: Number,
  pfDeduction: Number,
  esiDeduction: Number,
  taxDeduction: Number,
  lopDeduction: Number,
  otherDeductions: Number,
  totalDeductions: Number,
  netPayable: Number,
  attendanceDetails: {
    totalWorkingDays: Number,
    presentDays: Number,
    absentDays: Number,
    halfDays: Number
  },
  status: {
    type: String,
    enum: ["DRAFT", "PROCESSED", "APPROVED", "LOCKED"],
    default: "DRAFT"
  },
  remarks: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = {
  PayrollRun: mongoose.model("PayrollRun", PayrollRunSchema),
  PayrollEntry: mongoose.model("PayrollEntry", PayrollEntrySchema)
};

