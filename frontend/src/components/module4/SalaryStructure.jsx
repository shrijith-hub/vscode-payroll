import { useState } from "react";

function SalaryStructure({ onSalaryCalculated }) {
  const [basic, setBasic] = useState(0);
  const [hra, setHra] = useState(0);
  const [allowances, setAllowances] = useState(0);
  const [pf, setPf] = useState(0);
  const [tax, setTax] = useState(0);

  const grossSalary =
    Number(basic) + Number(hra) + Number(allowances);

  const totalDeductions =
    Number(pf) + Number(tax);

  const netSalary = grossSalary - totalDeductions;

  const calculateSalary = () => {
    onSalaryCalculated({
      gross: grossSalary,
      deductions: totalDeductions,
      net: netSalary,
    });
  };

  return (
    <div className="card max-w-xl mb-6">
      <h2 className="text-lg font-semibold mb-4">
        Salary Structure
      </h2>

      <div className="grid grid-cols-2 gap-4">
        <input
          type="number"
          placeholder="Basic Salary"
          className="border p-2 rounded"
          onChange={(e) => setBasic(e.target.value)}
        />
        <input
          type="number"
          placeholder="HRA"
          className="border p-2 rounded"
          onChange={(e) => setHra(e.target.value)}
        />
        <input
          type="number"
          placeholder="Allowances"
          className="border p-2 rounded"
          onChange={(e) => setAllowances(e.target.value)}
        />
        <input
          type="number"
          placeholder="PF"
          className="border p-2 rounded"
          onChange={(e) => setPf(e.target.value)}
        />
        <input
          type="number"
          placeholder="Tax"
          className="border p-2 rounded"
          onChange={(e) => setTax(e.target.value)}
        />
      </div>

      <button
        onClick={calculateSalary}
        className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded"
      >
        Calculate Salary
      </button>

      <div className="mt-4 text-sm">
        <p>Gross Salary: ₹{grossSalary}</p>
        <p>Total Deductions: ₹{totalDeductions}</p>
        <p className="font-semibold">
          Net Salary: ₹{netSalary}
        </p>
      </div>
    </div>
  );
}

export default SalaryStructure;
