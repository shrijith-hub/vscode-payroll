import { useState, useEffect } from "react";
import api from "../api/api";

function PayrunComparison() {
  const [payruns, setPayruns] = useState([]);
  const [selectedPayrun1, setSelectedPayrun1] = useState(null);
  const [selectedPayrun2, setSelectedPayrun2] = useState(null);
  const [comparisonData, setComparisonData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all payruns on mount
  useEffect(() => {
    const fetchPayruns = async () => {
      try {
        const response = await api.get("/payroll/payruns");
        setPayruns(response.data);
      } catch (err) {
        setError("Failed to fetch payruns");
      }
    };
    fetchPayruns();
  }, []);

  // Compare two payruns
  const handleCompare = async () => {
    if (!selectedPayrun1 || !selectedPayrun2) {
      setError("Please select two payruns to compare");
      return;
    }

    if (selectedPayrun1._id === selectedPayrun2._id) {
      setError("Please select different payruns");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Fetch full details for both payruns
      const payrun1Response = await api.get(`/payroll/payruns/${selectedPayrun1._id}`);
      const payrun2Response = await api.get(`/payroll/payruns/${selectedPayrun2._id}`);

      const payrun1 = payrun1Response.data;
      const payrun2 = payrun2Response.data;

      // Create comparison data
      const comparison = comparePayruns(payrun1, payrun2);
      setComparisonData(comparison);
    } catch (err) {
      setError("Failed to compare payruns");
    } finally {
      setLoading(false);
    }
  };

  // Compare logic
  const comparePayruns = (payrun1, payrun2) => {
    // Map employee data by ID for easier comparison
    const entries1 = {};
    const entries2 = {};

    payrun1.payrollEntries.forEach((entry) => {
      entries1[entry.employeeId] = entry;
    });

    payrun2.payrollEntries.forEach((entry) => {
      entries2[entry.employeeId] = entry;
    });

    // Get all unique employee IDs
    const allEmployeeIds = new Set([
      ...Object.keys(entries1),
      ...Object.keys(entries2)
    ]);

    // Calculate differences
    const employeeComparisons = Array.from(allEmployeeIds).map((empId) => {
      const entry1 = entries1[empId];
      const entry2 = entries2[empId];

      if (!entry1) {
        return {
          employeeId: empId,
          employeeName: entry2.employeeName,
          status: "NEW",
          basicSalary1: 0,
          basicSalary2: entry2.basicSalary,
          basicSalaryDiff: entry2.basicSalary,
          basicSalaryDiffPercent: 100,
          grossSalary1: 0,
          grossSalary2: entry2.grossSalary,
          grossSalaryDiff: entry2.grossSalary,
          totalDeductions1: 0,
          totalDeductions2: entry2.totalDeductions,
          deductionsDiff: entry2.totalDeductions,
          deductionsDiffPercent: 100,
          netPayable1: 0,
          netPayable2: entry2.netPayable,
          netPayableDiff: entry2.netPayable
        };
      }

      if (!entry2) {
        return {
          employeeId: empId,
          employeeName: entry1.employeeName,
          status: "REMOVED",
          basicSalary1: entry1.basicSalary,
          basicSalary2: 0,
          basicSalaryDiff: -entry1.basicSalary,
          basicSalaryDiffPercent: -100,
          grossSalary1: entry1.grossSalary,
          grossSalary2: 0,
          grossSalaryDiff: -entry1.grossSalary,
          totalDeductions1: entry1.totalDeductions,
          totalDeductions2: 0,
          deductionsDiff: -entry1.totalDeductions,
          deductionsDiffPercent: -100,
          netPayable1: entry1.netPayable,
          netPayable2: 0,
          netPayableDiff: -entry1.netPayable
        };
      }

      const basicDiff = entry2.basicSalary - entry1.basicSalary;
      const basicPercent = entry1.basicSalary > 0 
        ? ((basicDiff / entry1.basicSalary) * 100).toFixed(2)
        : 0;

      const deductionsDiff = entry2.totalDeductions - entry1.totalDeductions;
      const deductionsPercent = entry1.totalDeductions > 0 
        ? ((deductionsDiff / entry1.totalDeductions) * 100).toFixed(2)
        : (deductionsDiff > 0 ? 100 : 0);

      return {
        employeeId: empId,
        employeeName: entry1.employeeName,
        status: "EXISTING",
        basicSalary1: entry1.basicSalary,
        basicSalary2: entry2.basicSalary,
        basicSalaryDiff: basicDiff,
        basicSalaryDiffPercent: basicPercent,
        hra1: entry1.hra,
        hra2: entry2.hra,
        hraDiff: entry2.hra - entry1.hra,
        allowances1: entry1.allowances,
        allowances2: entry2.allowances,
        allowancesDiff: entry2.allowances - entry1.allowances,
        grossSalary1: entry1.grossSalary,
        grossSalary2: entry2.grossSalary,
        grossSalaryDiff: entry2.grossSalary - entry1.grossSalary,
        pf1: entry1.pfDeduction,
        pf2: entry2.pfDeduction,
        pfDiff: entry2.pfDeduction - entry1.pfDeduction,
        esi1: entry1.esiDeduction,
        esi2: entry2.esiDeduction,
        esiDiff: entry2.esiDeduction - entry1.esiDeduction,
        tax1: entry1.taxDeduction,
        tax2: entry2.taxDeduction,
        taxDiff: entry2.taxDeduction - entry1.taxDeduction,
        totalDeductions1: entry1.totalDeductions,
        totalDeductions2: entry2.totalDeductions,
        deductionsDiff,
        deductionsDiffPercent: deductionsPercent,
        netPayable1: entry1.netPayable,
        netPayable2: entry2.netPayable,
        netPayableDiff: entry2.netPayable - entry1.netPayable
      };
    });

    // Calculate summary statistics
    const summary = {
      totalGrossDiff: employeeComparisons.reduce((sum, emp) => sum + emp.grossSalaryDiff, 0),
      totalDeductionsDiff: employeeComparisons.reduce((sum, emp) => sum + emp.deductionsDiff, 0),
      totalNetDiff: employeeComparisons.reduce((sum, emp) => sum + emp.netPayableDiff, 0),
      employeesAdded: employeeComparisons.filter(e => e.status === "NEW").length,
      employeesRemoved: employeeComparisons.filter(e => e.status === "REMOVED").length,
      employeesModified: employeeComparisons.filter(e => e.status === "EXISTING" && e.basicSalaryDiff !== 0).length
    };

    return {
      payrun1: payrun1,
      payrun2: payrun2,
      employeeComparisons,
      summary
    };
  };

  const getDifferenceColor = (value) => {
    if (value > 0) return "text-green-600 font-semibold";
    if (value < 0) return "text-red-600 font-semibold";
    return "text-gray-600";
  };

  const getPercentColor = (percent) => {
    if (percent > 0) return "bg-green-100 text-green-800";
    if (percent < 0) return "bg-red-100 text-red-800";
    return "bg-gray-100 text-gray-800";
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Payrun Comparison</h1>

        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 p-4 rounded-lg">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {/* Comparison Setup */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Select Payruns to Compare</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
            {/* Payrun 1 Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                First Payrun (Base)
              </label>
              <select
                value={selectedPayrun1?._id || ""}
                onChange={(e) => {
                  const selected = payruns.find(p => p._id === e.target.value);
                  setSelectedPayrun1(selected);
                }}
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-600 outline-none"
              >
                <option value="">-- Select Payrun --</option>
                {payruns.map((payrun) => (
                  <option key={payrun._id} value={payrun._id}>
                    {payrun.name} ({payrun.month} {payrun.year})
                  </option>
                ))}
              </select>
              {selectedPayrun1 && (
                <p className="text-sm text-gray-600 mt-2">
                  Status: <span className="font-semibold">{selectedPayrun1.status}</span> | 
                  Employees: <span className="font-semibold">{selectedPayrun1.payrollEntries?.length || 0}</span>
                </p>
              )}
            </div>

            {/* Payrun 2 Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Second Payrun (Compare)
              </label>
              <select
                value={selectedPayrun2?._id || ""}
                onChange={(e) => {
                  const selected = payruns.find(p => p._id === e.target.value);
                  setSelectedPayrun2(selected);
                }}
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-600 outline-none"
              >
                <option value="">-- Select Payrun --</option>
                {payruns.map((payrun) => (
                  <option key={payrun._id} value={payrun._id}>
                    {payrun.name} ({payrun.month} {payrun.year})
                  </option>
                ))}
              </select>
              {selectedPayrun2 && (
                <p className="text-sm text-gray-600 mt-2">
                  Status: <span className="font-semibold">{selectedPayrun2.status}</span> | 
                  Employees: <span className="font-semibold">{selectedPayrun2.payrollEntries?.length || 0}</span>
                </p>
              )}
            </div>
          </div>

          <button
            onClick={handleCompare}
            disabled={loading || !selectedPayrun1 || !selectedPayrun2}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-semibold py-2 rounded-lg transition"
          >
            {loading ? "Comparing..." : "Compare Payruns"}
          </button>
        </div>

        {/* Comparison Results */}
        {comparisonData && (
          <>
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                <p className="text-gray-600 text-sm">Total Gross Difference</p>
                <p className={`text-2xl font-bold ${comparisonData.summary.totalGrossDiff >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{Math.abs(comparisonData.summary.totalGrossDiff).toLocaleString()}
                  <span className="text-sm ml-2">{comparisonData.summary.totalGrossDiff >= 0 ? '↑' : '↓'}</span>
                </p>
              </div>

              <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                <p className="text-gray-600 text-sm">Total Deductions Difference</p>
                <p className={`text-2xl font-bold ${comparisonData.summary.totalDeductionsDiff >= 0 ? 'text-red-600' : 'text-green-600'}`}>
                  ₹{Math.abs(comparisonData.summary.totalDeductionsDiff).toLocaleString()}
                  <span className="text-sm ml-2">{comparisonData.summary.totalDeductionsDiff >= 0 ? '↑' : '↓'}</span>
                </p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                <p className="text-gray-600 text-sm">Total Net Difference</p>
                <p className={`text-2xl font-bold ${comparisonData.summary.totalNetDiff >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{Math.abs(comparisonData.summary.totalNetDiff).toLocaleString()}
                  <span className="text-sm ml-2">{comparisonData.summary.totalNetDiff >= 0 ? '↑' : '↓'}</span>
                </p>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
                <p className="text-gray-600 text-sm">Changes</p>
                <p className="text-sm mt-2">
                  <span className="font-semibold text-green-600">+{comparisonData.summary.employeesAdded}</span> Added |
                  <span className="font-semibold text-orange-600"> ~{comparisonData.summary.employeesModified}</span> Modified |
                  <span className="font-semibold text-red-600"> -{comparisonData.summary.employeesRemoved}</span> Removed
                </p>
              </div>
            </div>

            {/* Comparison Table */}
            <div className="bg-white rounded-lg shadow overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-100 border-b-2 border-gray-300">
                  <tr>
                    <th className="text-left p-3 font-semibold">Employee</th>
                    <th className="text-right p-3 font-semibold bg-blue-50">Basic Salary</th>
                    <th className="text-right p-3 font-semibold bg-blue-50">Change %</th>
                    <th className="text-right p-3 font-semibold bg-green-50">Gross Salary</th>
                    <th className="text-right p-3 font-semibold bg-green-50">Difference</th>
                    <th className="text-right p-3 font-semibold bg-red-50">PF</th>
                    <th className="text-right p-3 font-semibold bg-red-50">ESI</th>
                    <th className="text-right p-3 font-semibold bg-red-50">Tax</th>
                    <th className="text-right p-3 font-semibold bg-red-100">Total Deductions</th>
                    <th className="text-right p-3 font-semibold bg-orange-50">Deduction Change</th>
                    <th className="text-right p-3 font-semibold bg-purple-100">Net Payable</th>
                    <th className="text-right p-3 font-semibold bg-purple-50">Difference</th>
                    <th className="text-center p-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.employeeComparisons.map((emp, idx) => (
                    <tr key={idx} className="border-b hover:bg-gray-50">
                      <td className="p-3 font-medium text-gray-900">{emp.employeeName}</td>
                      
                      {/* Basic Salary */}
                      <td className="text-right p-3 bg-blue-50">
                        <div className="text-xs text-gray-600">
                          ₹{emp.basicSalary1.toLocaleString()} → ₹{emp.basicSalary2.toLocaleString()}
                        </div>
                      </td>
                      <td className={`text-right p-3 bg-blue-50 ${getPercentColor(emp.basicSalaryDiffPercent)}`}>
                        <span className="px-2 py-1 rounded text-xs font-semibold">
                          {emp.basicSalaryDiffPercent > 0 ? '+' : ''}{emp.basicSalaryDiffPercent}%
                        </span>
                      </td>

                      {/* Gross Salary */}
                      <td className="text-right p-3 bg-green-50">
                        <div className="text-xs text-gray-600">
                          ₹{emp.grossSalary1.toLocaleString()} → ₹{emp.grossSalary2.toLocaleString()}
                        </div>
                      </td>
                      <td className={`text-right p-3 bg-green-50 font-semibold ${getDifferenceColor(emp.grossSalaryDiff)}`}>
                        {emp.grossSalaryDiff > 0 ? '+' : ''}{emp.grossSalaryDiff.toLocaleString()}
                      </td>

                      {/* Deductions */}
                      <td className="text-right p-3 bg-red-50 text-xs">
                        {emp.pf1} → {emp.pf2}
                        <div className={getDifferenceColor(emp.pfDiff)}>({emp.pfDiff > 0 ? '+' : ''}{emp.pfDiff})</div>
                      </td>
                      <td className="text-right p-3 bg-red-50 text-xs">
                        {emp.esi1} → {emp.esi2}
                        <div className={getDifferenceColor(emp.esiDiff)}>({emp.esiDiff > 0 ? '+' : ''}{emp.esiDiff})</div>
                      </td>
                      <td className="text-right p-3 bg-red-50 text-xs">
                        {emp.tax1} → {emp.tax2}
                        <div className={getDifferenceColor(emp.taxDiff)}>({emp.taxDiff > 0 ? '+' : ''}{emp.taxDiff})</div>
                      </td>
                      <td className="text-right p-3 bg-red-100 font-semibold">
                        <div className="text-xs text-gray-600">
                          ₹{emp.totalDeductions1.toLocaleString()} → ₹{emp.totalDeductions2.toLocaleString()}
                        </div>
                      </td>
                      <td className={`text-right p-3 bg-orange-50 font-semibold ${getDifferenceColor(emp.deductionsDiff)}`}>
                        {emp.deductionsDiff > 0 ? '+' : ''}{emp.deductionsDiff.toLocaleString()}
                      </td>

                      {/* Net Payable */}
                      <td className="text-right p-3 bg-purple-100 font-semibold">
                        <div className="text-xs text-gray-600">
                          ₹{emp.netPayable1.toLocaleString()} → ₹{emp.netPayable2.toLocaleString()}
                        </div>
                      </td>
                      <td className={`text-right p-3 bg-purple-50 font-semibold ${getDifferenceColor(emp.netPayableDiff)}`}>
                        {emp.netPayableDiff > 0 ? '+' : ''}{emp.netPayableDiff.toLocaleString()}
                      </td>

                      {/* Status */}
                      <td className="text-center p-3">
                        {emp.status === "NEW" && (
                          <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-semibold">NEW</span>
                        )}
                        {emp.status === "REMOVED" && (
                          <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-semibold">REMOVED</span>
                        )}
                        {emp.status === "EXISTING" && emp.basicSalaryDiff !== 0 && (
                          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-semibold">MODIFIED</span>
                        )}
                        {emp.status === "EXISTING" && emp.basicSalaryDiff === 0 && (
                          <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs font-semibold">SAME</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Summary Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="bg-white rounded-lg shadow p-4">
                <h3 className="font-semibold text-gray-900 mb-4">Payrun 1: {comparisonData.payrun1.name}</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Month:</span>
                    <span className="font-semibold">{comparisonData.payrun1.month} {comparisonData.payrun1.year}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className="font-semibold">{comparisonData.payrun1.status}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Gross:</span>
                    <span className="font-semibold">₹{comparisonData.payrun1.totalGross?.toLocaleString() || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Deductions:</span>
                    <span className="font-semibold">₹{comparisonData.payrun1.totalDeductions?.toLocaleString() || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Net:</span>
                    <span className="font-semibold">₹{comparisonData.payrun1.totalNetPayable?.toLocaleString() || 0}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-4">
                <h3 className="font-semibold text-gray-900 mb-4">Payrun 2: {comparisonData.payrun2.name}</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Month:</span>
                    <span className="font-semibold">{comparisonData.payrun2.month} {comparisonData.payrun2.year}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className="font-semibold">{comparisonData.payrun2.status}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Gross:</span>
                    <span className="font-semibold">₹{comparisonData.payrun2.totalGross?.toLocaleString() || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Deductions:</span>
                    <span className="font-semibold">₹{comparisonData.payrun2.totalDeductions?.toLocaleString() || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Net:</span>
                    <span className="font-semibold">₹{comparisonData.payrun2.totalNetPayable?.toLocaleString() || 0}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-4">
                <h3 className="font-semibold text-gray-900 mb-4">Overall Changes</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Employees Added:</span>
                    <span className="font-semibold text-green-600">+{comparisonData.summary.employeesAdded}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Employees Modified:</span>
                    <span className="font-semibold text-blue-600">~{comparisonData.summary.employeesModified}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Employees Removed:</span>
                    <span className="font-semibold text-red-600">-{comparisonData.summary.employeesRemoved}</span>
                  </div>
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Net Payroll Change:</span>
                      <span className={`font-bold ${comparisonData.summary.totalNetDiff >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {comparisonData.summary.totalNetDiff >= 0 ? '+' : ''}₹{comparisonData.summary.totalNetDiff.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* No Payruns Message */}
        {payruns.length === 0 && !comparisonData && (
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <p className="text-gray-600">No payruns available for comparison. Create some payruns first.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default PayrunComparison;
