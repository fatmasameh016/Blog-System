const User = require("../models/User");
const bcrypt = require("bcryptjs");

// Get All Users
exports.getUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get User By ID
exports.getUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password");

        if (!user)
            return res.status(404).json({
                message: "User not found"
            });

        res.json(user);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

// Update User
exports.updateUser = async (req, res) => {
    try {

        if (req.body.password) {

            const salt = await bcrypt.genSalt(10);

            req.body.password = await bcrypt.hash(
                req.body.password,
                salt
            );
        }

        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        ).select("-password");

        res.json(user);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

// Delete User
exports.deleteUser = async (req, res) => {

    try {

        await User.findByIdAndDelete(req.params.id);

        res.json({
            message: "User deleted successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};