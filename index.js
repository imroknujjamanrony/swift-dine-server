// app.js
const express = require("express");
const app = express();

const connectDB = require("./config/dbConnect");
const cors = require("cors");

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", userRoutes);

// Connect DB
connectDB();

module.exports = app;
