import api from "../api/api";

export const generatePayslip = (payrollId) => {
  return api.post("/payslip/generate", { payrollId });
};

export const getPayslip = (payrollId) => {
  return api.get(`/payslip/${payrollId}`);
};
