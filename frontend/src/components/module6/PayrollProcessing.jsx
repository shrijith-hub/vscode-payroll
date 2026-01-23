import { useState } from "react";

function PayrollProcessing({ salaryData, onPayrollApproved }) {
  const [status, setStatus] = useState("Not Processed");

  const runPayroll = () => {
    setStatus("Processed");
  };

  const approvePayroll = () => {
    setStatus("Approved & Locked");
    onPayrollApproved("Approved & Locked");
  };

  return (
    <div className="card max-w-xl">
      <h2 className="text-lg font-semibold mb-4">
        Module 6: Payroll Processing
      </h2>

      {salaryData ? (
        <div className="mb-4 text-sm">
          <p>Gross Salary: ₹{salaryData.gross}</p>
          <p>Total Deductions: ₹{salaryData.deductions}</p>
          <p className="font-semibold">
            Net Salary: ₹{salaryData.net}
          </p>
        </div>
      ) : (
        <p className="text-sm text-gray-500 mb-4">
          Please calculate salary first.
        </p>
      )}

      <p className="mb-4">
        Current Status:{" "}
        <span className="font-semibold text-indigo-600">
          {status}
        </span>
      </p>

      <div className="flex gap-4">
        <button
          onClick={runPayroll}
          disabled={!salaryData || status !== "Not Processed"}
          className="bg-blue-600 disabled:bg-gray-400 text-white px-4 py-2 rounded"
        >
          Run Payroll
        </button>

        <button
          onClick={approvePayroll}
          disabled={status !== "Processed"}
          className="bg-green-600 disabled:bg-gray-400 text-white px-4 py-2 rounded"
        >
          Approve Payroll
        </button>
      </div>
    </div>
  );
}

export default PayrollProcessing;

