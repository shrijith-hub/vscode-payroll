const express = require("express");
const cors = require("cors");

// ROUTE IMPORTS
const authRoutes = require("./routes/authRoutes");
const payslipRoutes = require("./routes/payslipRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const payrollRoutes = require("./routes/payrollRoutes");
const salaryStructureRoutes = require("./routes/salaryStructureRoutes");
const employeeRoutes = require("./routes/employeeRoutes");

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Payroll Backend Running 🚀");
});

// ROUTES 
app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/salary-structure", salaryStructureRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/payroll", payrollRoutes);
app.use("/api/payslip", payslipRoutes);

module.exports = app;