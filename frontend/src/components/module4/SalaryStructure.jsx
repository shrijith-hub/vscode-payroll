import { useState } from "react";

function SalaryStructure({ onSalaryCalculated }) {
  const [earnings, setEarnings] = useState({
    basic: 0,
    hra: 0,
    allowances: 0,
  });

  const [deductions, setDeductions] = useState({
    pf: 0,
    esi: 0,
    tax: 0,
  });

  const totalEarnings =
    Object.values(earnings).reduce((sum, val) => sum + Number(val), 0);

  const totalDeductions =
    Object.values(deductions).reduce((sum, val) => sum + Number(val), 0);

  const netSalary = totalEarnings - totalDeductions;

  const calculateSalary = () => {
    onSalaryCalculated({
      earnings,
      deductions,
      gross: totalEarnings,
      deductionsTotal: totalDeductions,
      net: netSalary,
    });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">
          Salary Structure
        </h2>

        <div className="grid grid-cols-2 gap-8">
          {/* Earnings Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-green-700 pb-2 border-b-2 border-green-200">
              Earnings
            </h3>
            <div className="space-y-3">
              {Object.keys(earnings).map((key) => (
                <div key={key} className="flex items-center">
                  <label className="w-32 text-sm font-medium text-gray-700 capitalize">
                    {key.replace(/([A-Z])/g, " $1")}:
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    className="flex-1 border border-gray-300 p-2 rounded text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    value={earnings[key]}
                    onChange={(e) =>
                      setEarnings({ ...earnings, [key]: e.target.value })
                    }
                  />
                </div>
              ))}
              <div className="border-t pt-3 mt-3">
                <div className="flex justify-between font-semibold text-green-700">
                  <span>Total Earnings:</span>
                  <span>₹{totalEarnings.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Deductions Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-red-700 pb-2 border-b-2 border-red-200">
              Deductions
            </h3>
            <div className="space-y-3">
              {Object.keys(deductions).map((key) => (
                <div key={key} className="flex items-center">
                  <label className="w-32 text-sm font-medium text-gray-700 capitalize">
                    {key === "pf" ? "PF" : key === "esi" ? "ESI" : key === "tax" ? "Tax" : key}:
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    className="flex-1 border border-gray-300 p-2 rounded text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    value={deductions[key]}
                    onChange={(e) =>
                      setDeductions({ ...deductions, [key]: e.target.value })
                    }
                  />
                </div>
              ))}
              <div className="border-t pt-3 mt-3">
                <div className="flex justify-between font-semibold text-red-700">
                  <span>Total Deductions:</span>
                  <span>₹{totalDeductions.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Net Salary Summary */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border border-indigo-200">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-sm text-gray-600 mb-1">Gross Salary</p>
              <p className="text-2xl font-bold text-green-600">
                ₹{totalEarnings.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Deductions</p>
              <p className="text-2xl font-bold text-red-600">
                ₹{totalDeductions.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Net Salary</p>
              <p className="text-3xl font-bold text-indigo-600">
                ₹{netSalary.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={calculateSalary}
          className="w-full mt-6 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200"
        >
          Calculate Salary Structure
        </button>
      </div>
    </div>
  );
}

export default SalaryStructure;
