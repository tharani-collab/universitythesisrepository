const Thesis = require("../models/Thesis");

// CREATE THESIS
exports.createThesis = async (req, res) => {
    try {
        const {
            title,
            author,
            department,
            abstract,
            keywords,
            year
        } = req.body;

        if (!title || !author || !department || !abstract || !year) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a PDF file"
            });
        }

        const thesis = await Thesis.create({
            title,
            author,
            department,
            abstract,
            keywords: keywords
                ? keywords.split(",").map(item => item.trim())
                : [],
            year: Number(year),
            fileUrl: `/uploads/${req.file.filename}`
        });

        res.status(201).json({
            message: "Thesis uploaded successfully!",
            thesis
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// GET ALL THESIS
exports.getAllThesis = async (req, res) => {
    try {
        const theses = await Thesis.find().sort({ createdAt: -1 });

        res.status(200).json({
            count: theses.length,
            theses
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET SINGLE THESIS
exports.getThesisById = async (req, res) => {
    try {
        const thesis = await Thesis.findById(req.params.id);

        if (!thesis) {
            return res.status(404).json({
                message: "Thesis not found"
            });
        }

        res.status(200).json(thesis);

    } catch (error) {
        res.status(400).json({
            message: "Invalid Thesis ID"
        });
    }
};

// UPDATE THESIS
exports.updateThesis = async (req, res) => {
    try {
        const thesis = await Thesis.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!thesis) {
            return res.status(404).json({
                message: "Thesis not found"
            });
        }

        res.status(200).json({
            message: "Thesis updated successfully!",
            thesis
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// DELETE THESIS
exports.deleteThesis = async (req, res) => {
    try {
        const thesis = await Thesis.findByIdAndDelete(req.params.id);

        if (!thesis) {
            return res.status(404).json({
                message: "Thesis not found"
            });
        }

        res.status(200).json({
            message: "Thesis deleted successfully!"
        });

    } catch (error) {
        res.status(400).json({
            message: "Invalid Thesis ID"
        });
    }
};