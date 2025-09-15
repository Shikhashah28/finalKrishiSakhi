// server.js
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Serve static files (CSS, JS, images)
app.use(express.static(path.join(__dirname)));

// Routes for each page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "krishi-sakhi-signin.html"));
});

app.get("/chatbot", (req, res) => {
  res.sendFile(path.join(__dirname, "chatbot.html"));
});

app.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "krishi-sakhi-about.html"));
});

app.get("/home", (req, res) => {
  res.sendFile(path.join(__dirname, "homepage.html"));
});

app.get("/reminder", (req, res) => {
  res.sendFile(path.join(__dirname, "reminder.html"));
});

app.get("/settings", (req, res) => {
  res.sendFile(path.join(__dirname, "settings.html"));
});

app.get("/cropdetails", (req, res) => {
  res.sendFile(path.join(__dirname, "crop-details.html"));
});

app.get("/profile", (req, res) => {
  res.sendFile(path.join(__dirname, "profile.html"));
});

app.get("/schemes", (req, res) => {
  res.sendFile(path.join(__dirname, "scheme.html"));
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
