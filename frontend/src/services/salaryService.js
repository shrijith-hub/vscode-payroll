import api from "../api/api";

export const createSalaryStructure = (data) => {
  return api.post("/salary-structure/create", data);
};
