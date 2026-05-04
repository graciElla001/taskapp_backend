const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/", (req, res) => {
  res.send("Backend is working 🚀");
});

app.get("/api/tasks", (req, res) => {
  res.json([
    { id: 1, task: "Learn AWS" },
    { id: 2, task: "Deploy app" }
  ]);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});