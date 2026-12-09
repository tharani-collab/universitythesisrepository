const User = require("../models/User");
const fs = require("fs");
const path = require("path");

// UPLOAD / CHANGE PROFILE PHOTO
exports.updateProfilePhoto = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please select an image"
            });
        }

        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Delete old profile photo
        if (user.profilePhoto) {
            const oldPath = path.join(
                __dirname,
                "../uploads",
                path.basename(user.profilePhoto)
            );

            if (fs.existsSync(oldPath)) {
                fs.unlinkSync(oldPath);
            }
        }

        // Save new profile photo path
        user.profilePhoto = `/uploads/${req.file.filename}`;

        await user.save();

        res.json({
            message: "Profile photo updated successfully",
            profilePhoto: user.profilePhoto
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// REMOVE PROFILE PHOTO
exports.removeProfilePhoto = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (user.profilePhoto) {
            const oldPath = path.join(
                __dirname,
                "../uploads",
                path.basename(user.profilePhoto)
            );

            if (fs.existsSync(oldPath)) {
                fs.unlinkSync(oldPath);
            }
        }

        user.profilePhoto = "";
        await user.save();

        res.json({
            message: "Profile photo removed successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};