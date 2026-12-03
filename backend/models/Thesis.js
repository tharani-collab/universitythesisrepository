const mongoose = require("mongoose");

const thesisSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },

    author: {
        type: String,
        required: true
    },

    department: {
        type: String,
        required: true
    },

    abstract: {
        type: String,
        required: true
    },

    keywords: {
        type: [String],
        default: []
    },

    year: {
        type: Number,
        required: true
    },

    fileUrl: {
        type: String,
        default: ""
    },

    uploadedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Thesis", thesisSchema);