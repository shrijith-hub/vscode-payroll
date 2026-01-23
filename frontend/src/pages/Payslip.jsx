import { generatePayslip, getPayslip } from "../services/payslipService";

const createPayslip = async () => {
  await generatePayslip(payrollId);
  alert("Payslip generated");
};

const fetchPayslip = async () => {
  const res = await getPayslip(payrollId);
  console.log(res.data);
};
