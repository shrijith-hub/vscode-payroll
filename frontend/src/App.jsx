import { useState, useEffect } from "react";

import Payrun from "./components/Payrun";
import EmployeeManagement from "./components/EmployeeManagement";
import PayrunComparison from "./components/PayrunComparison";
import api from "./api/api";

function App() {
  // Navigation state
  const [activeModule, setActiveModule] = useState("payrun");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedRole, setSelectedRole] = useState("ADMIN");

  // Initialize with default user
  useEffect(() => {
    // Set a default user for testing
    // The backend routes are still protected with RBAC
    const defaultUser = {
      id: "test-user",
      name: "Test User",
      email: "test@payroll.com",
      role: selectedRole,
      employeeId: "TEST001"
    };
    
    setUser(defaultUser);
    localStorage.setItem("user", JSON.stringify(defaultUser));
    setLoading(false);
  }, [selectedRole]);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    setUser(null);
    setSelectedRole("ADMIN");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Role-based visibility for modules
  const canAccessPayroll = ["ADMIN", "HR", "MANAGER"].includes(user.role);
  const canAccessEmployees = ["ADMIN", "HR"].includes(user.role);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navigation Header */}
      <nav className="bg-indigo-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Payroll Management System</h1>
              <p className="text-indigo-100 text-sm">
                Welcome, <strong>{user.name}</strong> ({user.role})
              </p>
            </div>
            <div className="flex gap-2 flex-wrap">
              {canAccessEmployees && (
                <button
                  onClick={() => setActiveModule("employees")}
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    activeModule === "employees"
                      ? "bg-white text-indigo-600"
                      : "hover:bg-indigo-500"
                  }`}
                >
                  Employees
                </button>
              )}
              {canAccessPayroll && (
                <button
                  onClick={() => setActiveModule("payrun")}
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    activeModule === "payrun"
                      ? "bg-white text-indigo-600"
                      : "hover:bg-indigo-500"
                  }`}
                >
                  Payrun Management
                </button>
              )}
              {canAccessPayroll && (
                <button
                  onClick={() => setActiveModule("comparison")}
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    activeModule === "comparison"
                      ? "bg-white text-indigo-600"
                      : "hover:bg-indigo-500"
                  }`}
                >
                  Payrun Comparison
                </button>
              )}
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg font-semibold bg-red-500 hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="p-6">
        {activeModule === "employees" && canAccessEmployees ? (
          /* Employee Management Module */
          <EmployeeManagement />
        ) : activeModule === "comparison" && canAccessPayroll ? (
          /* Payrun Comparison Module */
          <PayrunComparison />
        ) : (
          /* Payrun Management Module */
          <Payrun />
        )}
      </div>
    </div>
  );
}

export default App;
