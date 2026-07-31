const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../model/user");
const AppError = require("../utils/AppError");

exports.register = async (req, res) => {
  const exists = await User.exists({ email: req.body.email });
  if (exists) throw new AppError("Email already exists", 409);
  const user = await User.create({ ...req.body, password: await bcrypt.hash(req.body.password, 10) });
  res.status(201).json({ id: user.id, username: user.username, email: user.email });
};

exports.login = async (req, res) => {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is not configured");
  const user = await User.findOne({ email: req.body.email }).select("+password");
  if (!user || !(await bcrypt.compare(req.body.password, user.password))) throw new AppError("Invalid email or password", 401);
  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
  res.json({ token });
};

const isSelfOrAdmin = (requestUser, targetId) => requestUser.id === targetId || ["admin", "super-admin"].includes(requestUser.role);

exports.getAll = async (req, res) => {
  if (!["admin", "super-admin"].includes(req.user.role)) throw new AppError("Admin access is required", 403);
  res.json(await User.find().select("-password"));
};

exports.getOne = async (req, res) => {
  if (!isSelfOrAdmin(req.user, req.params.id)) throw new AppError("You are not allowed to view this user", 403);
  const user = await User.findById(req.params.id).select("-password");
  if (!user) throw new AppError("User not found", 404);
  res.json(user);
};

exports.update = async (req, res) => {
  if (!isSelfOrAdmin(req.user, req.params.id)) throw new AppError("You are not allowed to update this user", 403);
  const updates = { ...req.body };
  if (updates.password) updates.password = await bcrypt.hash(updates.password, 10);
  const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true }).select("-password");
  if (!user) throw new AppError("User not found", 404);
  res.json(user);
};

exports.remove = async (req, res) => {
  if (req.user.role !== "super-admin") throw new AppError("Super-admin access is required", 403);
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) throw new AppError("User not found", 404);
  res.json({ message: "User deleted successfully" });
};
