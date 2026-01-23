import { useState } from "react";

import SalaryStructure from "./components/module4/SalaryStructure";
import Attendance from "./components/module5/Attendance";
import PayrollProcessing from "./components/module6/PayrollProcessing";
import Payslip from "./components/module7/Payslip";

function App() {
  // From Module 4
  const [salaryData, setSalaryData] = useState(null);

  // From Module 5
  const [attendanceData, setAttendanceData] = useState(null);

  // From Module 6
  const [payrollStatus, setPayrollStatus] = useState(null);

  // Net salary after attendance
  const finalSalary = attendanceData
    ? {
        gross: salaryData.gross,
        deductions: salaryData.deductions + attendanceData.lopAmount,
        net: attendanceData.finalNetSalary,
      }
    : salaryData;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold text-indigo-600 mb-6">
        Payroll Management System
      </h1>

      {/* Module 4 */}
      <SalaryStructure onSalaryCalculated={setSalaryData} />

      {/* Module 5 */}
      <Attendance
        baseSalary={salaryData?.net ?? null}
        onAttendanceProcessed={setAttendanceData}
      />

      {/* Module 6 */}
      <PayrollProcessing
        salaryData={finalSalary}
        onPayrollApproved={setPayrollStatus}
      />

      {/* Module 7 */}
      <Payslip
        salaryData={finalSalary}
        payrollStatus={payrollStatus}
      />
    </div>
  );
}

export default App;
