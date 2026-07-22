const mongoose = require("mongoose");

const departments = ["HR", "IT", "Finance", "Sales"];

const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phoneNumber: {
    type: Number,
    required: true,
  },
  department: {
    type: String,
    enum: departments,
    required: true,
  },
}, {
  timestamps: true,
});

module.exports = { Employee: mongoose.model("Employee", employeeSchema) };
