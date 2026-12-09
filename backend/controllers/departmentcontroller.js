const Department = require("../models/department");

// GET ALL DEPARTMENTS
exports.getDepartments = async (req, res) => {
    try {
        const departments = await Department.find().sort({ name: 1 });

        res.json({
            count: departments.length,
            departments
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// ADD NEW DEPARTMENT (ADMIN ONLY)
exports.addDepartment = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                message: "Department name is required"
            });
        }

        const departmentName = name.trim();

        const existingDepartment = await Department.findOne({
            name: {
                $regex: `^${departmentName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
                $options: "i"
            }
        });

        if (existingDepartment) {
            return res.status(400).json({
                message: "Department already exists"
            });
        }

        const department = await Department.create({
            name: departmentName
        });

        res.status(201).json({
            message: "Department added successfully",
            department
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// DELETE DEPARTMENT (ADMIN ONLY)
exports.deleteDepartment = async (req, res) => {
    try {
        const department = await Department.findByIdAndDelete(
            req.params.id
        );

        if (!department) {
            return res.status(404).json({
                message: "Department not found"
            });
        }

        res.json({
            message: "Department deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};