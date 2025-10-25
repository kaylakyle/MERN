const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Connect to database
connectDB();

// Routes
app.use("/students", require("./routes/StudentRoutes"));
console.log(" Student routes loaded successfully");

// Default route (home page)
app.get("/", (req, res) => {
    res.send("Welcome to the Student Management API, API server is running....");
});

// Start server 
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
});
