const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello! Welcome to the API server.");
});

module.exports = app;
