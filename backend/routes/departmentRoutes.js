const express = require("express");
const router = express.Router();

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

const {
    getDepartments,
    addDepartment,
    deleteDepartment
} = require("../controllers/departmentcontroller");

// Get departments - logged-in users
router.get("/", protect, getDepartments);

// Add department - Admin only
router.post("/", protect, adminOnly, addDepartment);

// Delete department - Admin only
router.delete("/:id", protect, adminOnly, deleteDepartment);

module.exports = router;