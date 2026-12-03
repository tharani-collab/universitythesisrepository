const express = require("express");
const router = express.Router();

const {
    register,
    login
} = require("../controllers/authController");

// Test route
router.get("/", (req, res) => {
    res.json({
        success: true,
        message: "ThesisHub Authentication API is working!"
    });
});

// Register API
router.post("/register", register);

// Login API
router.post("/login", login);

module.exports = router;