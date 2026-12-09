const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const profileUpload = require("../middleware/profileUpload");

const {
    updateProfilePhoto,
    removeProfilePhoto
} = require("../controllers/profileController");

// Upload or change profile photo
router.put(
    "/photo",
    protect,
    profileUpload.single("photo"),
    updateProfilePhoto
);

// Remove profile photo
router.delete(
    "/photo",
    protect,
    removeProfilePhoto
);

module.exports = router;