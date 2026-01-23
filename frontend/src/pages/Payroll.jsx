import { runPayroll } from "../services/payrollService";

const processPayroll = async () => {
  const res = await runPayroll({
    employeeId,
    month: "January-2026"
  });

  console.log("Payroll ID:", res.data._id);
};
