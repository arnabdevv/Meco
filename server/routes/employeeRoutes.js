const express = require("express");
const router = express.Router();

const {
  listEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} = require("../controllers/employeeController.js");
const authenticate = require("../middleware/authMiddleware.js");

router.use(authenticate);

router.get("/", listEmployees);

router.get("/:id", getEmployeeById);

router.post("/", createEmployee);

router.put("/:id", updateEmployee);

router.delete("/:id", deleteEmployee);

module.exports = router;
