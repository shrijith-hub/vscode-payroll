const jwt = require("jsonwebtoken");
const Employee = require("../models/Employee");

// Login endpoint
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    // Find employee by email
    const employee = await Employee.findOne({ email });
    if (!employee) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Check if employee is active
    if (employee.status !== "ACTIVE") {
      return res.status(403).json({ error: "Employee account is not active" });
    }

    // Verify password
    const isPasswordValid = await employee.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Create JWT token
    const token = jwt.sign(
      {
        id: employee._id,
        email: employee.email,
        name: employee.name,
        role: employee.role,
        employeeId: employee.employeeId
      },
      process.env.JWT_SECRET || "your-secret-key",
      { expiresIn: "24h" }
    );

    res.status(200).json({
      token,
      user: {
        id: employee._id,
        email: employee.email,
        name: employee.name,
        role: employee.role,
        employeeId: employee.employeeId,
        department: employee.department,
        designation: employee.designation
      }
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Get current user info
exports.getCurrentUser = async (req, res) => {
  try {
    const employee = await Employee.findById(req.user.id).select("-password");
    if (!employee) {
      return res.status(404).json({ error: "User not found" });
    }
    res.status(200).json(employee);
  } catch (error) {
    console.error("Get user error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Register a new user (Admin only)
exports.register = async (req, res) => {
  try {
    const { employeeId, name, email, password, role, department, designation } = req.body;

    // Check if employee already exists
    const existingEmployee = await Employee.findOne({ $or: [{ email }, { employeeId }] });
    if (existingEmployee) {
      return res.status(400).json({ error: "Employee with this email or ID already exists" });
    }

    // Create new employee
    const newEmployee = new Employee({
      employeeId,
      name,
      email,
      password,
      role: role || "EMPLOYEE",
      department,
      designation,
      status: "ACTIVE"
    });

    await newEmployee.save();

    res.status(201).json({
      message: "Employee created successfully",
      employee: {
        id: newEmployee._id,
        employeeId: newEmployee.employeeId,
        name: newEmployee.name,
        email: newEmployee.email,
        role: newEmployee.role,
        department: newEmployee.department,
        designation: newEmployee.designation
      }
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ error: error.message });
  }
};

// Verify token (for frontend)
exports.verifyToken = async (req, res) => {
  try {
    const employee = await Employee.findById(req.user.id).select("-password");
    if (!employee) {
      return res.status(404).json({ error: "User not found" });
    }
    res.status(200).json({
      valid: true,
      user: {
        id: employee._id,
        email: employee.email,
        name: employee.name,
        role: employee.role,
        employeeId: employee.employeeId,
        department: employee.department
      }
    });
  } catch (error) {
    res.status(401).json({ valid: false, error: "Invalid token" });
  }
};
