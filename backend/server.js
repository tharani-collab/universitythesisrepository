const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

// Database connection
const connectDB = require("./config/db");

// Import routes
const authRoutes = require("./routes/authRoutes");
const thesisRoutes = require("./routes/thesisRoutes");
const profileRoutes = require("./routes/profileRoutes");
const departmentRoutes = require("./routes/departmentRoutes");

// Create Express application FIRST
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/thesis", thesisRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/departments", departmentRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to ThesisHub API!");
});

// Server
const PORT = process.env.PORT || 5000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`ThesisHub Server running at http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Database connection failed:", error.message);
    });