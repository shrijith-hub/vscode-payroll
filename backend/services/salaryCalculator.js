exports.calculateSalary = (earnings, deductions) => {
  const gross =
    earnings.basic +
    earnings.hra +
    earnings.allowances;

  const totalDeductions =
    deductions.pf +
    deductions.esi +
    deductions.tax;

  return {
    grossSalary: gross,
    netSalary: gross - totalDeductions
  };
};
