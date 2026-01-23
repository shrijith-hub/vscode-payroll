import api from "../api/api";

export const markAttendance = (data) => {
  return api.post("/attendance/mark", data);
};
