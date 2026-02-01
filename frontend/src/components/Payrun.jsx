import { useState, useEffect } from "react";
import api from "../api/api";

function Payrun() {
  const [payruns, setPayruns] = useState([]);
  const [selectedPayrun, setSelectedPayrun] = useState(null);
  const [showCreatePayrun, setShowCreatePayrun] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    month: "",
    year: new Date().getFullYear(),
    employeeId: "",
    basicSalary: 0,
    hra: 0,
    allowances: 0,
    pf: 0,
    esi: 0,
    tax: 0,
  });
  const [employees, setEmployees] = useState([]);
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [connectionError, setConnectionError] = useState(false);

  // Fetch all payruns
  useEffect(() => {
    fetchPayruns();
    fetchEmployees();
  }, []);

  const fetchPayruns = async () => {
    try {
      setError(null);
      setConnectionError(false);
      const response = await api.get("/payroll/payruns");
      setPayruns(response.data);
    } catch (error) {
      console.error("Error fetching payruns:", error);
      setConnectionError(true);
      setError("Unable to connect to backend. Please ensure the backend server is running on port 5000.");
    }
  };

  const fetchEmployees = async () => {
    try {
      setError(null);
      setConnectionError(false);
      const response = await api.get("/employees");
      setEmployees(response.data);
    } catch (error) {
      console.error("Error fetching employees:", error);
      setConnectionError(true);
      setError("Unable to fetch employees. Please ensure the backend server is running.");
    }
  };

  const handleCreatePayrun = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.post("/payroll/payruns", {
        name: formData.name,
        month: formData.month,
        year: formData.year,
      });
      setPayruns([...payruns, response.data]);
      setSelectedPayrun(response.data);
      setShowCreatePayrun(false);
      setFormData({
        name: "",
        month: "",
        year: new Date().getFullYear(),
        employeeId: "",
        basicSalary: 0,
        hra: 0,
        allowances: 0,
        pf: 0,
        esi: 0,
        tax: 0,
      });
    } catch (error) {
      console.error("Error creating payrun:", error);
      setError("Failed to create payrun");
    }
    setLoading(false);
  };

  const handleAddEmployeeWithSalary = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const salaryData = {
        payrunId: selectedPayrun._id,
        employeeId: formData.employeeId,
        basicSalary: Number(formData.basicSalary),
        hra: Number(formData.hra),
        allowances: Number(formData.allowances),
        pf: Number(formData.pf),
        esi: Number(formData.esi),
        tax: Number(formData.tax),
      };

      const response = await api.post(
        `/payroll/payruns/${selectedPayrun._id}/add-employee`,
        salaryData
      );
      
      setSelectedPayrun({
        ...selectedPayrun,
        payrollEntries: [...(selectedPayrun.payrollEntries || []), response.data],
        totalGross: (selectedPayrun.totalGross || 0) + response.data.grossSalary,
        totalDeductions:
          (selectedPayrun.totalDeductions || 0) + response.data.totalDeductions,
        totalNetPayable:
          (selectedPayrun.totalNetPayable || 0) + response.data.netPayable,
      });

      // Reset form
      setFormData({
        name: formData.name,
        month: formData.month,
        year: formData.year,
        employeeId: "",
        basicSalary: 0,
        hra: 0,
        allowances: 0,
        pf: 0,
        esi: 0,
        tax: 0,
      });
    } catch (error) {
      console.error("Error adding employee to payrun:", error);
      setError("Failed to add employee to payrun");
    }
    setLoading(false);
  };

  const calculateSalary = (basic, hra, allowances, pf, esi, tax) => {
    const gross = basic + hra + allowances;
    const deductions = pf + esi + tax;
    const net = gross - deductions;
    return { gross, deductions, net };
  };

  const handleProcessPayrun = async (payrunId) => {
    setLoading(true);
    try {
      const response = await api.post(`/payroll/payruns/${payrunId}/process`);
      setPayruns(payruns.map((p) => (p._id === payrunId ? response.data : p)));
      setSelectedPayrun(response.data);
    } catch (error) {
      console.error("Error processing payrun:", error);
    }
    setLoading(false);
  };

  const handleApprovePayrun = async (payrunId) => {
    setLoading(true);
    try {
      const response = await api.post(`/payroll/payruns/${payrunId}/approve`, {
        approvedBy: "Admin User",
      });
      setPayruns(payruns.map((p) => (p._id === payrunId ? response.data : p)));
      setSelectedPayrun(response.data);
    } catch (error) {
      console.error("Error approving payrun:", error);
    }
    setLoading(false);
  };

  const handleLockPayrun = async (payrunId) => {
    setLoading(true);
    try {
      const response = await api.post(`/payroll/payruns/${payrunId}/lock`);
      setPayruns(payruns.map((p) => (p._id === payrunId ? response.data : p)));
      setSelectedPayrun(response.data);
    } catch (error) {
      console.error("Error locking payrun:", error);
      setError("Failed to lock payrun");
    }
    setLoading(false);
  };

  const handleCancel = () => {
    // Clear error messages
    setError(null);
    setConnectionError(false);
    
    // Reset form data
    setFormData({
      name: "",
      month: "",
      year: new Date().getFullYear(),
      employeeId: "",
      basicSalary: 0,
      hra: 0,
      allowances: 0,
      pf: 0,
      esi: 0,
      tax: 0,
    });
    
    // Close forms and deselect payrun
    setShowCreatePayrun(false);
    setSelectedPayrun(null);
    setLoading(false);
  };

  const downloadBankTransferFile = async (payrunId, format) => {
    try {
      const endpoint = format === "csv" 
        ? `/payroll/payruns/${payrunId}/bank-transfer-csv`
        : `/payroll/payruns/${payrunId}/bank-transfer`;
      
      const response = await api.get(endpoint, {
        responseType: format === "csv" ? "text" : "blob",
      });

      // Create blob and download
      const blob = new Blob([response.data], { 
        type: format === "csv" ? "text/csv" : "text/plain" 
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `BankTransfer_${selectedPayrun.name}_${selectedPayrun.month}_${selectedPayrun.year}.${format === "csv" ? "csv" : "txt"}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading bank transfer file:", error);
      setError("Failed to download bank transfer file");
    }
  };

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case "DRAFT":
        return "bg-gray-200 text-gray-800";
      case "PROCESSED":
        return "bg-blue-200 text-blue-800";
      case "APPROVED":
        return "bg-green-200 text-green-800";
      case "LOCKED":
        return "bg-red-200 text-red-800";
      default:
        return "bg-gray-200 text-gray-800";
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Error/Connection Alert */}
      {(connectionError || error) && (
        <div className="mb-6 bg-red-50 border border-red-200 p-4 rounded-lg">
          <h3 className="text-red-800 font-semibold mb-2">⚠️ {connectionError ? "Backend Connection Error" : "Error"}</h3>
          <p className="text-red-700 text-sm mb-3">{error}</p>
          <div className="flex gap-2">
            <button
              onClick={() => {
                fetchPayruns();
                fetchEmployees();
              }}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              Retry Connection
            </button>
            <button
              onClick={handleCancel}
              className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700"
            >
              Cancel & Clear
            </button>
          </div>
          {connectionError && (
            <>
              <p className="text-red-600 text-sm mt-2">
                To fix this, start the backend server:
              </p>
              <code className="text-xs bg-red-100 p-2 rounded block mt-2">
                cd backend && npm start
              </code>
            </>
          )}
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Payrun Management</h1>
          <div className="flex gap-2">
            {(showCreatePayrun || selectedPayrun) && (
              <button
                onClick={handleCancel}
                className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
              >
                ✕ Exit
              </button>
            )}
            <button
              onClick={() => setShowCreatePayrun(!showCreatePayrun)}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              {showCreatePayrun ? "Cancel" : "Create New Payrun"}
            </button>
          </div>
        </div>

        {/* Create Payrun Form */}
        {showCreatePayrun && !selectedPayrun && (
          <div className="bg-white p-6 rounded-lg shadow mb-6 border-2 border-indigo-200">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Create New Payrun</h2>
              <button
                onClick={handleCancel}
                className="text-gray-500 hover:text-red-600 text-2xl font-bold transition"
                title="Close this form"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleCreatePayrun} className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Payrun Name (e.g., January 2026)"
                  className="border p-2 rounded"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
                <select
                  className="border p-2 rounded"
                  value={formData.month}
                  onChange={(e) =>
                    setFormData({ ...formData, month: e.target.value })
                  }
                  required
                >
                  <option value="">Select Month</option>
                  {[
                    "January",
                    "February",
                    "March",
                    "April",
                    "May",
                    "June",
                    "July",
                    "August",
                    "September",
                    "October",
                    "November",
                    "December",
                  ].map((month) => (
                    <option key={month} value={month}>
                      {month}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  placeholder="Year"
                  className="border p-2 rounded"
                  value={formData.year}
                  onChange={(e) =>
                    setFormData({ ...formData, year: Number(e.target.value) })
                  }
                  required
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:bg-gray-400 transition"
                >
                  {loading ? "Creating..." : "Create Payrun"}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Add Employee to Payrun Form */}
        {selectedPayrun && selectedPayrun.status === "DRAFT" && (
          <div className="bg-white p-6 rounded-lg shadow mb-6 border-2 border-green-200">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Add Employee to Payrun</h2>
              <button
                onClick={handleCancel}
                className="text-gray-500 hover:text-red-600 text-2xl font-bold transition"
                title="Exit and clear payrun"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleAddEmployeeWithSalary} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <select
                  className="border p-2 rounded"
                  value={formData.employeeId}
                  onChange={(e) =>
                    setFormData({ ...formData, employeeId: e.target.value })
                  }
                  required
                >
                  <option value="">Select Employee</option>
                  {employees.map((emp) => (
                    <option key={emp._id} value={emp._id}>
                      {emp.name} ({emp.employeeId})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3 text-green-700">Earnings</h3>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Basic Salary</label>
                    <input
                      type="number"
                      className="w-full border p-2 rounded"
                      value={formData.basicSalary}
                      onChange={(e) =>
                        setFormData({ ...formData, basicSalary: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">HRA</label>
                    <input
                      type="number"
                      className="w-full border p-2 rounded"
                      value={formData.hra}
                      onChange={(e) =>
                        setFormData({ ...formData, hra: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Allowances</label>
                    <input
                      type="number"
                      className="w-full border p-2 rounded"
                      value={formData.allowances}
                      onChange={(e) =>
                        setFormData({ ...formData, allowances: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3 text-red-700">Deductions</h3>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">PF (Provident Fund)</label>
                    <input
                      type="number"
                      className="w-full border p-2 rounded"
                      value={formData.pf}
                      onChange={(e) =>
                        setFormData({ ...formData, pf: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">ESI (Employee State Insurance)</label>
                    <input
                      type="number"
                      className="w-full border p-2 rounded"
                      value={formData.esi}
                      onChange={(e) =>
                        setFormData({ ...formData, esi: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Taxes</label>
                    <input
                      type="number"
                      className="w-full border p-2 rounded"
                      value={formData.tax}
                      onChange={(e) =>
                        setFormData({ ...formData, tax: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Salary Summary */}
              {(() => {
                const salary = calculateSalary(
                  Number(formData.basicSalary),
                  Number(formData.hra),
                  Number(formData.allowances),
                  Number(formData.pf),
                  Number(formData.esi),
                  Number(formData.tax)
                );
                return (
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-indigo-200">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-xs text-gray-600">Gross Salary</p>
                        <p className="text-xl font-bold text-green-600">
                          ₹{salary.gross.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Total Deductions</p>
                        <p className="text-xl font-bold text-red-600">
                          ₹{salary.deductions.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Net Salary</p>
                        <p className="text-xl font-bold text-indigo-600">
                          ₹{salary.net.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })()}

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={loading || !formData.employeeId}
                  className="flex-1 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:bg-gray-400 font-semibold transition"
                >
                  {loading ? "Adding..." : "Add Employee to Payrun"}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 font-semibold transition"
                >
                  Exit
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="grid grid-cols-4 gap-6">
          {/* Payruns List */}
          <div className="col-span-1 bg-white rounded-lg shadow p-4">
            <h2 className="text-lg font-semibold mb-4">Payruns</h2>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {payruns.length > 0 ? (
                payruns.map((payrun) => (
                  <div
                    key={payrun._id}
                    onClick={() => setSelectedPayrun(payrun)}
                    className={`p-3 rounded cursor-pointer border ${
                      selectedPayrun?._id === payrun._id
                        ? "border-indigo-600 bg-indigo-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <p className="font-medium text-sm">{payrun.name}</p>
                    <p className="text-xs text-gray-600">
                      {payrun.month} {payrun.year}
                    </p>
                    <span
                      className={`inline-block text-xs px-2 py-1 rounded mt-1 ${getStatusBadgeColor(
                        payrun.status
                      )}`}
                    >
                      {payrun.status}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500">No payruns found</p>
              )}
            </div>
          </div>

          {/* Payrun Details */}
          <div className="col-span-3 bg-white rounded-lg shadow p-6">
            {selectedPayrun ? (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h2 className="text-2xl font-bold">{selectedPayrun.name}</h2>
                    <p className="text-gray-600">
                      {selectedPayrun.month} {selectedPayrun.year}
                    </p>
                  </div>
                  <span
                    className={`px-4 py-2 rounded text-white font-semibold ${
                      selectedPayrun.status === "DRAFT"
                        ? "bg-gray-500"
                        : selectedPayrun.status === "PROCESSED"
                        ? "bg-blue-500"
                        : selectedPayrun.status === "APPROVED"
                        ? "bg-green-500"
                        : "bg-red-500"
                    }`}
                  >
                    {selectedPayrun.status}
                  </span>
                </div>

                {/* Summary */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-blue-50 p-4 rounded">
                    <p className="text-gray-600 text-sm">Total Gross</p>
                    <p className="text-2xl font-bold text-blue-600">
                      ₹{selectedPayrun.totalGross || 0}
                    </p>
                  </div>
                  <div className="bg-red-50 p-4 rounded">
                    <p className="text-gray-600 text-sm">Total Deductions</p>
                    <p className="text-2xl font-bold text-red-600">
                      ₹{selectedPayrun.totalDeductions || 0}
                    </p>
                  </div>
                  <div className="bg-green-50 p-4 rounded">
                    <p className="text-gray-600 text-sm">Total Net Payable</p>
                    <p className="text-2xl font-bold text-green-600">
                      ₹{selectedPayrun.totalNetPayable || 0}
                    </p>
                  </div>
                </div>

                {/* Payroll Entries Table */}
                <div className="overflow-x-auto mb-6">
                  <table className="w-full text-sm border-collapse">
                    <thead className="bg-gray-100 border-b-2 border-gray-300">
                      <tr>
                        <th className="text-left p-3 font-semibold">Employee</th>
                        <th className="text-right p-3 font-semibold bg-green-50">Basic</th>
                        <th className="text-right p-3 font-semibold bg-green-50">HRA</th>
                        <th className="text-right p-3 font-semibold bg-green-50">Allowances</th>
                        <th className="text-right p-3 font-semibold bg-green-100">Gross</th>
                        <th className="text-right p-3 font-semibold bg-red-50">PF</th>
                        <th className="text-right p-3 font-semibold bg-red-50">ESI</th>
                        <th className="text-right p-3 font-semibold bg-red-50">Tax</th>
                        <th className="text-right p-3 font-semibold bg-orange-50">LOP</th>
                        <th className="text-right p-3 font-semibold bg-red-100">Deductions</th>
                        <th className="text-right p-3 font-semibold bg-blue-50">Net Salary</th>
                        <th className="text-center p-3 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedPayrun.payrollEntries &&
                        selectedPayrun.payrollEntries.map((entry) => (
                          <tr key={entry._id} className="border-b hover:bg-gray-50">
                            <td className="p-3 font-medium">{entry.employeeName}</td>
                            <td className="text-right p-3 bg-green-50">
                              ₹{(entry.basicSalary || 0).toLocaleString()}
                            </td>
                            <td className="text-right p-3 bg-green-50">
                              ₹{(entry.hra || 0).toLocaleString()}
                            </td>
                            <td className="text-right p-3 bg-green-50">
                              ₹{(entry.allowances || 0).toLocaleString()}
                            </td>
                            <td className="text-right p-3 font-semibold bg-green-100">
                              ₹{(entry.grossSalary || 0).toLocaleString()}
                            </td>
                            <td className="text-right p-3 bg-red-50">
                              ₹{(entry.pfDeduction || 0).toLocaleString()}
                            </td>
                            <td className="text-right p-3 bg-red-50">
                              ₹{(entry.esiDeduction || 0).toLocaleString()}
                            </td>
                            <td className="text-right p-3 bg-red-50">
                              ₹{(entry.taxDeduction || 0).toLocaleString()}
                            </td>
                            <td className="text-right p-3 bg-orange-50 text-orange-700 font-semibold">
                              ₹{(entry.lopDeduction || 0).toLocaleString()}
                            </td>
                            <td className="text-right p-3 font-semibold bg-red-100">
                              ₹{(entry.totalDeductions || 0).toLocaleString()}
                            </td>
                            <td className="text-right p-3 font-bold text-blue-600 bg-blue-50">
                              ₹{(entry.netPayable || 0).toLocaleString()}
                            </td>
                            <td className="text-center p-3">
                              <span
                                className={`px-2 py-1 rounded text-xs font-medium ${getStatusBadgeColor(
                                  entry.status
                                )}`}
                              >
                                {entry.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3">
                  {selectedPayrun.status === "DRAFT" && (
                    <>
                      <button
                        onClick={() => handleProcessPayrun(selectedPayrun._id)}
                        disabled={loading}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400 transition"
                      >
                        {loading ? "Processing..." : "Process Payrun"}
                      </button>
                      <button
                        onClick={handleCancel}
                        className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                  {selectedPayrun.status === "PROCESSED" && (
                    <>
                      <button
                        onClick={() => handleApprovePayrun(selectedPayrun._id)}
                        disabled={loading}
                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:bg-gray-400 transition"
                      >
                        {loading ? "Approving..." : "Approve Payrun"}
                      </button>
                      <button
                        onClick={handleCancel}
                        className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                  {selectedPayrun.status === "APPROVED" && (
                    <>
                      <button
                        onClick={() => handleLockPayrun(selectedPayrun._id)}
                        disabled={loading}
                        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 disabled:bg-gray-400 transition"
                      >
                        {loading ? "Locking..." : "Lock Payrun"}
                      </button>
                      <button
                        onClick={handleCancel}
                        className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                  {selectedPayrun.status === "LOCKED" && (
                    <>
                      <p className="text-green-600 font-semibold">
                        ✓ Payrun Locked & Final
                      </p>
                      <button
                        onClick={() => downloadBankTransferFile(selectedPayrun._id, "txt")}
                        disabled={loading}
                        className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 transition flex items-center gap-2"
                      >
                        💾 Bank Transfer File (TXT)
                      </button>
                      <button
                        onClick={() => downloadBankTransferFile(selectedPayrun._id, "csv")}
                        disabled={loading}
                        className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 transition flex items-center gap-2"
                      >
                        📊 Bank Transfer File (CSV)
                      </button>
                      <button
                        onClick={handleCancel}
                        className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition ml-auto"
                      >
                        Clear Selection
                      </button>
                    </>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  Select a payrun to view details
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payrun;
