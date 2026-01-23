function Payslip({ salaryData, payrollStatus }) {
  return (
    <div className="card max-w-xl mx-auto mt-10">
      <h2 className="text-lg font-semibold mb-4">
        Module 7: Payslip
      </h2>

      {salaryData && payrollStatus === "Approved & Locked" ? (
        <div className="text-sm space-y-2">
          <p><b>Employee:</b> Demo User</p>
          <p><b>Month:</b> January</p>

          <hr />

          <p><b>Gross Salary:</b> ₹{salaryData.gross}</p>
          <p><b>Deductions:</b> ₹{salaryData.deductions}</p>
          <p className="font-semibold text-green-600">
            <b>Net Pay:</b> ₹{salaryData.net}
          </p>

          <button className="mt-4 bg-purple-600 text-white px-4 py-2 rounded">
            Download Payslip
          </button>
        </div>
      ) : (
        <p className="text-gray-500">
          Payslip not available.
        </p>
      )}
    </div>
  );
}

export default Payslip;
