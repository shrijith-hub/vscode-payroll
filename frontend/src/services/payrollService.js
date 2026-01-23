import api from "../api/api";

export const runPayroll = (data) => {
  return api.post("/payroll/run", data);
};
