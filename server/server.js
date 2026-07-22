const express = require("express");
const cors = require("cors");

const { connectDB } = require("./config/db.js");

const auth = require("./routes/authRoutes.js");
const employee = require("./routes/employeeRoutes.js");

const port = 3000;

connectDB();

const app = express();

const origin = "http://localhost:5173";
app.use(
  cors({
    origin: origin,
  }),
);

app.use(express.json());
app.use("/api/auth", auth);
app.use("/api/employee", employee);

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
