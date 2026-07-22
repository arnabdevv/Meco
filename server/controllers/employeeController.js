const { Employee } = require("../models/Employee.js");

const departments = ["HR", "IT", "Finance", "Sales"];

const listEmployees = async (req, res) => {
  const employees = await Employee.find().sort({ createdAt: -1 });

  return res.status(200).json({
    success: true,
    employees,
  });
};

const getEmployeeById = async (req, res) => {
  const employee = await Employee.findById(req.params.id);

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  return res.status(200).json({
    success: true,
    employee,
  });
};

const createEmployee = async (req, res) => {
  const { name, email, phoneNumber, department } = req.body;

  if (!name || !email || !phoneNumber || !department) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (!departments.includes(department)) {
    return res.status(400).json({ message: "Invalid department" });
  }

  const existingEmployee = await Employee.findOne({ email });
  if (existingEmployee) {
    return res.status(400).json({ message: "Employee already exists" });
  }

  const employee = await Employee.create({
    name,
    email,
    phoneNumber,
    department,
  });

  return res.status(201).json({
    success: true,
    message: "Employee created successfully",
    employee,
  });
};

const updateEmployee = async (req, res) => {
  const { name, email, phoneNumber, department } = req.body;

  const update = {};

  if (name !== undefined) update.name = name;
  if (email !== undefined) update.email = email;
  if (phoneNumber !== undefined) update.phoneNumber = phoneNumber;
  if (department !== undefined) update.department = department;

  if (department !== undefined && !departments.includes(department)) {
    return res.status(400).json({ message: "Invalid department" });
  }

  const employee = await Employee.findByIdAndUpdate(
    req.params.id,
    { $set: update },
    { returnDocument: "after", runValidators: true },
  );

  res.status(201).json({
    success: true,
    message: "Employee updated successfully",
    employee: {
      id: employee._id,
      name: employee.name,
      email: employee.email,
      phoneNumber: employee.phoneNumber,
      department: employee.department,
    },
  });
};

const deleteEmployee = async (req, res) => {
  const employee = await Employee.findByIdAndDelete(req.params.id);

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  res.status(200).json({ message: "Employee deleted successfully" });
};

module.exports = {
  listEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};
