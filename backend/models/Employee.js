const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const EmployeeSchema = new mongoose.Schema({
  employeeId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ["ADMIN", "HR", "MANAGER", "EMPLOYEE"],
    default: "EMPLOYEE",
    required: true
  },
  department: String,
  designation: String,
  dateOfJoining: Date,
  status: {
    type: String,
    enum: ["ACTIVE", "INACTIVE", "ON_LEAVE"],
    default: "ACTIVE"
  },
  bankDetails: {
    bankName: String,
    accountNumber: String,
    ifscCode: String
  },
  createdAt: { type: Date, default: Date.now }
});

// Hash password before saving
EmployeeSchema.pre("save", async function(next) {
  if (!this.isModified("password")) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare password
EmployeeSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("Employee", EmployeeSchema);
