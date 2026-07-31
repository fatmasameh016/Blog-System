const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const {
    registerValidation,
    loginValidation
} = require("../validation/authValidation");

// Register
exports.register = async (req, res) => {

    const { error } = registerValidation(req.body);

    if (error)
        return res.status(400).json({ message: error.details[0].message });

    try {

        const userExist = await User.findOne({
            email: req.body.email
        });

        if (userExist)
            return res.status(400).json({
                message: "Email already exists"
            });

        const salt = await bcrypt.genSalt(10);

        const hashedPassword =
            await bcrypt.hash(req.body.password, salt);

        const user = new User({
            username: req.body.username,
            email: req.body.email,
            password: hashedPassword
        });

        await user.save();

        res.status(201).json({
            message: "User Registered Successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Login
exports.login = async (req, res) => {

    const { error } = loginValidation(req.body);

    if (error)
        return res.status(400).json({
            message: error.details[0].message
        });

    try {

        const user = await User.findOne({
            email: req.body.email
        });

        if (!user)
            return res.status(404).json({
                message: "User Not Found"
            });

        const validPassword =
            await bcrypt.compare(
                req.body.password,
                user.password
            );

        if (!validPassword)
            return res.status(400).json({
                message: "Wrong Password"
            });

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.json({
            token
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};