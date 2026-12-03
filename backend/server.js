// Import required packages
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

// Load environment variables
dotenv.config();

// Import MongoDB connection
const connectDB = require("./config/db");

// Import routes
const authRoutes = require("./routes/authRoutes");
const thesisRoutes = require("./routes/thesisRoutes");

// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded PDF files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/thesis", thesisRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to ThesisHub API!");
});

// Server port
const PORT = process.env.PORT || 5000;

// Connect database and start server
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`ThesisHub Server running at http://localhost:${PORT}`);
    });
});