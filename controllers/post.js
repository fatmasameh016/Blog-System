const Post = require("../model/post");
const AppError = require("../utils/AppError");
const imageKit = require("../middleware/image-kit");
const { createImageName } = require("../utils/file-opration");

const ensureOwner = (post, user) => {
  if (post.author.toString() !== user.id && !["admin", "super-admin"].includes(user.role)) {
    throw new AppError("You are not allowed to modify this post", 403);
  }
};

exports.create = async (req, res) => {
  const images = [];
  for (const file of req.files || []) {
    const uploaded = await imageKit.upload({ file: file.buffer, fileName: createImageName(file.originalname) });
    images.push(uploaded.url);
  }
  const post = await Post.create({ ...req.body, images, author: req.user.id });
  res.status(201).json(post);
};

exports.getAll = async (req, res) => res.json(await Post.find().populate("author", "username email"));

exports.getOne = async (req, res) => {
  const post = await Post.findById(req.params.id).populate("author", "username email");
  if (!post) throw new AppError("Post not found", 404);
  res.json(post);
};

exports.update = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) throw new AppError("Post not found", 404);
  ensureOwner(post, req.user);
  Object.assign(post, req.body);
  await post.save();
  res.json(post);
};

exports.remove = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) throw new AppError("Post not found", 404);
  ensureOwner(post, req.user);
  await post.deleteOne();
  res.json({ message: "Post deleted successfully" });
};
