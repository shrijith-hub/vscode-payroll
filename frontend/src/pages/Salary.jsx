import { createSalaryStructure } from "../services/salaryService";

const handleSubmit = async () => {
  await createSalaryStructure({
    employeeId,
    basic: 20000,
    hra: 8000,
    allowances: 4000,
    pf: 1800,
    tax: 1200
  });

  alert("Salary structure saved");
};
