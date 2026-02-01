const express = require("express");
const router = express.Router();

const {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee
} = require("../controllers/employeeController");

const { verifyToken, checkRole } = require("../middlewares/authMiddleware");

router.get("/", verifyToken, getAllEmployees);
router.get("/:id", verifyToken, getEmployeeById);
router.post("/", verifyToken, checkRole(["ADMIN", "HR"]), createEmployee);
router.put("/:id", verifyToken, checkRole(["ADMIN", "HR"]), updateEmployee);
router.delete("/:id", verifyToken, checkRole(["ADMIN"]), deleteEmployee);

module.exports = router;
