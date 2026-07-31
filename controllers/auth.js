const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../model/user");
const AppError = require("../utils/AppError");

exports.register = async (req, res) => {
  const exists = await User.exists({ email: req.body.email });
  if (exists) throw new AppError("Email already exists", 409);

  const user = await User.create({
    username: req.body.username,
    email: req.body.email,
    password: await bcrypt.hash(req.body.password, 10)
  });

  res.status(201).json({ id: user.id, username: user.username, email: user.email });
};

exports.login = async (req, res) => {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is not configured");
  const user = await User.findOne({ email: req.body.email }).select("+password");
  if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
  res.json({ token });
};
