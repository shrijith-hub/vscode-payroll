const { PayrollRun, PayrollEntry } = require("../models/Payroll");
const SalaryStructure = require("../models/SalaryStructure");
const Employee = require("../models/Employee");
const {
  getAttendance,
  calculateLop
} = require("../services/attendanceService");

// Get all payrun records
exports.getAllPayruns = async (req, res) => {
  try {
    const payruns = await PayrollRun.find()
      .populate("payrollEntries")
      .sort({ createdDate: -1 });
    res.status(200).json(payruns);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get single payrun by ID
exports.getPayrunById = async (req, res) => {
  try {
    const payrun = await PayrollRun.findById(req.params.id)
      .populate({
        path: "payrollEntries",
        populate: { path: "employeeId" }
      });
    if (!payrun) {
      return res.status(404).json({ error: "Payrun not found" });
    }
    res.status(200).json(payrun);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create new payrun
exports.createPayrun = async (req, res) => {
  try {
    const { name, month, year, employeeIds } = req.body;

    const payrun = new PayrollRun({
      name,
      month,
      year,
      status: "DRAFT",
      payrollEntries: [],
      totalGross: 0,
      totalDeductions: 0,
      totalNetPayable: 0
    });

    await payrun.save();
    res.status(201).json(payrun);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add employee to payrun
exports.addEmployeeToPayrun = async (req, res) => {
  try {
    const { payrunId, employeeId, basicSalary, hra, allowances, pf, esi, tax } = req.body;
    const payrunIdFromUrl = req.params.id;
    const finalPayrunId = payrunId || payrunIdFromUrl;

    const payrun = await PayrollRun.findById(finalPayrunId);
    if (!payrun) {
      return res.status(404).json({ error: "Payrun not found" });
    }

    // Fetch employee details for name
    const employee = await Employee.findById(employeeId);
    const employeeName = employee ? employee.name : "Unknown";

    // Use provided salary data, or fetch from SalaryStructure if not provided
    let basicSalaryValue = basicSalary;
    let hraValue = hra;
    let allowancesValue = allowances;
    let pfValue = pf;
    let esiValue = esi;
    let taxValue = tax;

    // If salary data is not provided in request, fetch from SalaryStructure
    if (!basicSalaryValue || basicSalaryValue === 0) {
      const salary = await SalaryStructure.findOne({ employeeId });
      if (salary) {
        basicSalaryValue = salary.basicSalary;
        hraValue = salary.hra;
        allowancesValue = salary.allowances;
        pfValue = salary.pf;
        esiValue = salary.esi || 0;
        taxValue = salary.tax;
      }
    }

    const grossSalary = basicSalaryValue + hraValue + allowancesValue;
    const totalDeductions = pfValue + esiValue + taxValue;
    const netPayable = grossSalary - totalDeductions;

    const payrollEntry = new PayrollEntry({
      payrollRunId: finalPayrunId,
      employeeId,
      employeeName,
      basicSalary: basicSalaryValue,
      hra: hraValue,
      allowances: allowancesValue,
      grossSalary,
      pfDeduction: pfValue,
      esiDeduction: esiValue,
      taxDeduction: taxValue,
      otherDeductions: 0,
      totalDeductions,
      netPayable,
      status: "DRAFT"
    });

    await payrollEntry.save();
    payrun.payrollEntries.push(payrollEntry._id);
    await payrun.save();

    res.status(201).json(payrollEntry);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Process payrun (calculate LOP, final amounts)
exports.processPayrun = async (req, res) => {
  try {
    const payrunId = req.params.id;
    const payrun = await PayrollRun.findById(payrunId)
      .populate({
        path: "payrollEntries",
        populate: { path: "employeeId" }
      });

    if (!payrun) {
      return res.status(404).json({ error: "Payrun not found" });
    }

    let totalGross = 0;
    let totalDeductions = 0;
    let totalNetPayable = 0;

    for (let entry of payrun.payrollEntries) {
      try {
        // Fetch attendance data for the employee
        const attendance = await getAttendance(entry.employeeId._id || entry.employeeId, payrun.month, payrun.year);
        
        // Calculate LOP based on attendance
        const lopAmount = calculateLop(
          { grossSalary: entry.grossSalary },
          attendance
        );

        // Update entry with LOP and adjusted deductions
        entry.lopDeduction = lopAmount;
        entry.attendanceDetails = attendance;
        entry.totalDeductions = entry.pfDeduction + entry.esiDeduction + entry.taxDeduction + lopAmount;
        entry.netPayable = entry.grossSalary - entry.totalDeductions;
        entry.status = "PROCESSED";
        await entry.save();

        totalGross += entry.grossSalary;
        totalDeductions += entry.totalDeductions;
        totalNetPayable += entry.netPayable;
      } catch (entryError) {
        console.error(`Error processing entry for employee ${entry.employeeId}:`, entryError);
        // Continue with next entry even if one fails
      }
    }

    payrun.status = "PROCESSED";
    payrun.processedDate = new Date();
    payrun.totalGross = totalGross;
    payrun.totalDeductions = totalDeductions;
    payrun.totalNetPayable = totalNetPayable;
    await payrun.save();

    res.status(200).json(payrun);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Approve payrun
exports.approvePayrun = async (req, res) => {
  try {
    const payrunId = req.params.id;
    const { approvedBy } = req.body;

    const payrun = await PayrollRun.findById(payrunId);
    if (!payrun) {
      return res.status(404).json({ error: "Payrun not found" });
    }

    if (payrun.status !== "PROCESSED") {
      return res.status(400).json({ error: "Payrun must be processed before approval" });
    }

    payrun.status = "APPROVED";
    payrun.approvedBy = approvedBy;
    payrun.approvedDate = new Date();
    await payrun.save();

    // Update all entries to APPROVED
    await PayrollEntry.updateMany(
      { payrollRunId: payrunId },
      { status: "APPROVED" }
    );

    res.status(200).json(payrun);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Lock payrun (final state)
exports.lockPayrun = async (req, res) => {
  try {
    const payrunId = req.params.id;

    const payrun = await PayrollRun.findById(payrunId);
    if (!payrun) {
      return res.status(404).json({ error: "Payrun not found" });
    }

    if (payrun.status !== "APPROVED") {
      return res.status(400).json({ error: "Payrun must be approved before locking" });
    }

    payrun.status = "LOCKED";
    payrun.lockedDate = new Date();
    await payrun.save();

    // Update all entries to LOCKED
    await PayrollEntry.updateMany(
      { payrollRunId: payrunId },
      { status: "LOCKED" }
    );

    res.status(200).json(payrun);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Legacy endpoint - Run payroll for single employee
exports.runPayroll = async (req, res) => {
  try {
    const { employeeId, month } = req.body;

    const salary = await SalaryStructure.findOne({ employeeId });
    if (!salary) {
      return res.status(404).json({ error: "Salary structure not found" });
    }

    const attendance = await getAttendance(employeeId, month);
    const lopAmount = calculateLop(salary, attendance);

    const netPayable = salary.grossSalary - lopAmount;

    const payrollEntry = new PayrollEntry({
      employeeId,
      employeeName: salary.employeeName,
      basicSalary: salary.basicSalary,
      hra: salary.hra,
      allowances: salary.allowances,
      grossSalary: salary.grossSalary,
      pfDeduction: salary.pf,
      taxDeduction: salary.tax,
      lopAmount,
      totalDeductions: salary.pf + salary.tax + lopAmount,
      netPayable,
      status: "PROCESSED"
    });

    await payrollEntry.save();

    res.status(201).json(payrollEntry);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Generate Bank Transfer File (NEFT/RTGS Format)
exports.generateBankTransferFile = async (req, res) => {
  try {
    const { payrunId } = req.params;
    
    const payrun = await PayrollRun.findById(payrunId)
      .populate({
        path: "payrollEntries",
        populate: { path: "employeeId" }
      });

    if (!payrun) {
      return res.status(404).json({ error: "Payrun not found" });
    }

    if (payrun.status !== "LOCKED") {
      return res.status(400).json({ error: "Payrun must be locked to generate bank file" });
    }

    // Generate NEFT format file
    let fileContent = "";
    
    // Header
    fileContent += "PayrollRun|" + payrun.name + "|" + payrun.month + "|" + payrun.year + "|" + new Date().toISOString() + "\n";
    fileContent += "EmployeeID|EmployeeName|BankName|AccountNumber|IFSC|Amount|Status\n";

    // Employee records
    payrun.payrollEntries.forEach((entry, index) => {
      const employee = entry.employeeId;
      fileContent += [
        employee.employeeId || "N/A",
        employee.name || "N/A",
        employee.bankDetails?.bankName || "N/A",
        employee.bankDetails?.accountNumber || "N/A",
        employee.bankDetails?.ifscCode || "N/A",
        entry.netPayable || 0,
        "PENDING"
      ].join("|") + "\n";
    });

    // Footer with summary
    fileContent += "\nSUMMARY\n";
    fileContent += "TotalEmployees|" + payrun.payrollEntries.length + "\n";
    fileContent += "TotalAmount|" + payrun.totalNetPayable + "\n";
    fileContent += "ProcessDate|" + new Date().toLocaleDateString() + "\n";

    // Set response headers for file download
    res.setHeader("Content-Type", "text/plain");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="BankTransfer_${payrun.name}_${payrun.month}_${payrun.year}.txt"`
    );

    res.send(fileContent);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Generate CSV Bank Transfer File (Alternative format)
exports.generateBankTransferCSV = async (req, res) => {
  try {
    const { payrunId } = req.params;
    
    const payrun = await PayrollRun.findById(payrunId)
      .populate({
        path: "payrollEntries",
        populate: { path: "employeeId" }
      });

    if (!payrun) {
      return res.status(404).json({ error: "Payrun not found" });
    }

    if (payrun.status !== "LOCKED") {
      return res.status(400).json({ error: "Payrun must be locked to generate bank file" });
    }

    // Generate CSV format
    let csvContent = "data:text/csv;charset=utf-8,";
    
    // Headers
    csvContent += ["Employee ID", "Employee Name", "Bank Name", "Account Number", "IFSC Code", "Net Amount", "Status", "Date"].join(",") + "\n";

    // Data rows
    payrun.payrollEntries.forEach((entry) => {
      const employee = entry.employeeId;
      const row = [
        employee.employeeId || "N/A",
        employee.name || "N/A",
        employee.bankDetails?.bankName || "N/A",
        employee.bankDetails?.accountNumber || "N/A",
        employee.bankDetails?.ifscCode || "N/A",
        entry.netPayable || 0,
        "PENDING",
        new Date().toLocaleDateString()
      ].map(cell => `"${cell}"`).join(",");
      
      csvContent += row + "\n";
    });

    res.setHeader("Content-Type", "text/csv;charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="BankTransfer_${payrun.name}_${payrun.month}_${payrun.year}.csv"`
    );

    res.send(csvContent);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};