const mongoose = require("mongoose");
const Employee = require("./models/Employee");
require("dotenv").config();

const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/payroll_db");

    // Clear existing users (optional)
    await Employee.deleteMany({ email: { $in: ["admin@payroll.com", "hr@payroll.com", "manager@payroll.com", "employee@payroll.com"] } });

    const users = [
      {
        employeeId: "EMP001",
        name: "Admin User",
        email: "admin@payroll.com",
        password: "password",
        role: "ADMIN",
        department: "Management",
        designation: "System Administrator",
        status: "ACTIVE"
      },
      {
        employeeId: "EMP002",
        name: "HR Manager",
        email: "hr@payroll.com",
        password: "password",
        role: "HR",
        department: "Human Resources",
        designation: "HR Manager",
        status: "ACTIVE"
      },
      {
        employeeId: "EMP003",
        name: "Department Manager",
        email: "manager@payroll.com",
        password: "password",
        role: "MANAGER",
        department: "Operations",
        designation: "Manager",
        status: "ACTIVE"
      },
      {
        employeeId: "EMP004",
        name: "John Doe",
        email: "employee@payroll.com",
        password: "password",
        role: "EMPLOYEE",
        department: "Engineering",
        designation: "Software Engineer",
        status: "ACTIVE"
      }
    ];

    const createdUsers = await Employee.insertMany(users);
    console.log("✅ Users created successfully:");
    createdUsers.forEach(user => {
      console.log(`  - ${user.email} (${user.role})`);
    });

    process.exit(0);
  } catch (error) {
    console.error("Error seeding users:", error);
    process.exit(1);
  }
};

seedUsers();
