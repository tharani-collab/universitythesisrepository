const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");

const {
    createThesis,
    getAllThesis,
    getThesisById,
    updateThesis,
    deleteThesis
} = require("../controllers/thesisController");

// CREATE THESIS WITH PDF
router.post("/", upload.single("pdf"), createThesis);

// GET ALL
router.get("/", getAllThesis);

// GET BY ID
router.get("/:id", getThesisById);

// UPDATE
router.put("/:id", updateThesis);

// DELETE
router.delete("/:id", deleteThesis);

module.exports = router;