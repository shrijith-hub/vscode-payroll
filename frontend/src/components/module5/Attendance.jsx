import { useState } from "react";

function Attendance({ baseSalary, onAttendanceProcessed }) {
  const [workingDays, setWorkingDays] = useState(30);
  const [presentDays, setPresentDays] = useState(30);

  const lopDays = workingDays - presentDays;

  const lopAmount =
    baseSalary && workingDays > 0
      ? Math.round((baseSalary / workingDays) * lopDays)
      : 0;

  const finalNetSalary =
    baseSalary !== null ? baseSalary - lopAmount : null;

  const applyAttendance = () => {
    onAttendanceProcessed({
      lopDays,
      lopAmount,
      finalNetSalary,
    });
  };

  return (
    <div className="card max-w-xl mt-6">
      <h2 className="text-lg font-semibold mb-4">
        Module 5: Attendance & Loss of Pay (LOP)
      </h2>

      {baseSalary === null ? (
        <p className="text-sm text-gray-500">
          Please calculate salary first in Module 4.
        </p>
      ) : (
        <>
          {/* INPUT FIELDS */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Total Working Days (Month)
              </label>
              <input
                type="number"
                className="border p-2 rounded w-full"
                value={workingDays}
                onChange={(e) => setWorkingDays(Number(e.target.value))}
                placeholder="e.g. 30"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Present Days (Employee)
              </label>
              <input
                type="number"
                className="border p-2 rounded w-full"
                value={presentDays}
                onChange={(e) => setPresentDays(Number(e.target.value))}
                placeholder="e.g. 28"
              />
            </div>
          </div>

          {/* RESULTS */}
          <div className="mt-4 text-sm">
            <p>LOP Days: <b>{lopDays}</b></p>
            <p>LOP Amount: <b>₹{lopAmount}</b></p>
            <p className="font-semibold">
              Final Net Salary after LOP: ₹{finalNetSalary}
            </p>
          </div>

          {/* ACTION BUTTON */}
          <button
            onClick={applyAttendance}
            className="mt-4 bg-orange-600 text-white px-4 py-2 rounded"
          >
            Apply Attendance
          </button>
        </>
      )}
    </div>
  );
}

export default Attendance;
