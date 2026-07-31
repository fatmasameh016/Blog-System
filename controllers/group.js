const Group = require("../model/group");
const AppError = require("../utils/AppError");

const findGroup = async (id) => {
  const group = await Group.findById(id);
  if (!group) throw new AppError("Group not found", 404);
  return group;
};

const ensureOwnerOrSuperAdmin = (group, user) => {
  if (group.owner.toString() !== user.id && user.role !== "super-admin") {
    throw new AppError("You are not allowed to manage this group", 403);
  }
};

exports.create = async (req, res) => {
  const group = await Group.create({
    name: req.body.name,
    description: req.body.description,
    owner: req.user.id,
    admins: [req.user.id],
    members: [req.user.id]
  });
  res.status(201).json(group);
};

exports.getAll = async (req, res) => {
  const groups = await Group.find().populate("owner admins members", "username email");
  res.json(groups);
};

exports.getOne = async (req, res) => {
  const group = await Group.findById(req.params.id).populate("owner admins members", "username email");
  if (!group) throw new AppError("Group not found", 404);
  res.json(group);
};

exports.update = async (req, res) => {
  const group = await findGroup(req.params.id);
  ensureOwnerOrSuperAdmin(group, req.user);
  Object.assign(group, req.body);
  await group.save();
  res.json(group);
};

exports.remove = async (req, res) => {
  const group = await findGroup(req.params.id);
  ensureOwnerOrSuperAdmin(group, req.user);
  await group.deleteOne();
  res.json({ message: "Group deleted successfully" });
};

exports.addMember = async (req, res) => {
  const group = await findGroup(req.params.id);
  ensureOwnerOrSuperAdmin(group, req.user);
  if (group.members.some((member) => member.toString() === req.body.userId)) throw new AppError("Member already exists", 409);
  group.members.push(req.body.userId);
  await group.save();
  res.json(group);
};

exports.removeMember = async (req, res) => {
  const group = await findGroup(req.params.id);
  ensureOwnerOrSuperAdmin(group, req.user);
  if (group.owner.toString() === req.body.userId) throw new AppError("The group owner cannot be removed", 400);
  group.members.pull(req.body.userId);
  group.admins.pull(req.body.userId);
  await group.save();
  res.json(group);
};

exports.makeAdmin = async (req, res) => {
  const group = await findGroup(req.params.id);
  ensureOwnerOrSuperAdmin(group, req.user);
  if (!group.members.some((member) => member.toString() === req.body.userId)) throw new AppError("User is not a group member", 400);
  if (group.admins.some((admin) => admin.toString() === req.body.userId)) throw new AppError("User is already an admin", 409);
  group.admins.push(req.body.userId);
  await group.save();
  res.json(group);
};
