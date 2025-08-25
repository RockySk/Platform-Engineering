const express = require("express");
const cors = require("cors");
const serverless = require("serverless-http");

const app = express();
app.use(cors());
app.use(express.json());

let employees = [
  { id: 1, name: "Alice", role: "Engineer" },
  { id: 2, name: "Bob", role: "Manager" },
];

app.get("/employees", (req, res) => {
  res.json(employees);
});

app.post("/employees", (req, res) => {
  const newEmp = { id: employees.length + 1, ...req.body };
  employees.push(newEmp);
  res.status(201).json(newEmp);
});

// Export for AWS Lambda
module.exports.handler = serverless(app);

// If running locally, start on port 4000
if (require.main === module) {
  app.listen(4000, () => {
    console.log("Employee Service running locally on http://localhost:4000 🚀");
  });
}
