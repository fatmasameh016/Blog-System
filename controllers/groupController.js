const Group = require("../models/Group");

// Create Group
exports.createGroup = async (req, res) => {

    try {

        const group = await Group.create({
            name: req.body.name,
            description: req.body.description,
            owner: req.user.id,
            admins: [req.user.id],
            members: [req.user.id]
        });

        res.status(201).json(group);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Get All Groups
exports.getGroups = async (req, res) => {

    const groups = await Group.find()
        .populate("owner", "username")
        .populate("admins", "username")
        .populate("members", "username");

    res.json(groups);

};

// Get Group By ID
exports.getGroup = async (req, res) => {

    const group = await Group.findById(req.params.id)
        .populate("owner")
        .populate("admins")
        .populate("members");

    if (!group)
        return res.status(404).json({
            message: "Group not found"
        });

    res.json(group);

};

// Update Group
exports.updateGroup = async (req, res) => {

    const group = await Group.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(group);

};

// Delete Group
exports.deleteGroup = async (req, res) => {

    await Group.findByIdAndDelete(req.params.id);

    res.json({
        message: "Group deleted successfully"
    });

};
exports.addMember = async (req, res) => {
    try {

        const group = await Group.findById(req.params.id);

        if (!group)
            return res.status(404).json({
                message: "Group not found"
            });

        // Owner أو Super Admin فقط
        if (
            group.owner.toString() !== req.user.id &&
            req.user.role !== "super-admin"
        ) {
            return res.status(403).json({
                message: "You are not allowed to add members"
            });
        }

        // التأكد أن العضو غير موجود
        if (group.members.includes(req.body.userId)) {
            return res.status(400).json({
                message: "Member already exists"
            });
        }

        group.members.push(req.body.userId);

        await group.save();

        res.status(200).json({
            message: "Member added successfully",
            group
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
};
exports.removeMember = async (req, res) => {

    try {

        const group = await Group.findById(req.params.id);

        if (!group)
            return res.status(404).json({
                message: "Group not found"
            });

        if (
            group.owner.toString() !== req.user.id &&
            req.user.role !== "super-admin"
        ) {
            return res.status(403).json({
                message: "You are not allowed to remove members"
            });
        }

        group.members.pull(req.body.userId);

        group.admins.pull(req.body.userId);

        await group.save();

        res.status(200).json({
            message: "Member removed successfully",
            group
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};
exports.makeAdmin = async (req, res) => {

    try {

        const group = await Group.findById(req.params.id);

        if (!group)
            return res.status(404).json({
                message: "Group not found"
            });

        if (
            group.owner.toString() !== req.user.id &&
            req.user.role !== "super-admin"
        ) {
            return res.status(403).json({
                message: "Only Owner or Super Admin can assign admins"
            });
        }

        // لازم يكون عضو الأول
        if (!group.members.includes(req.body.userId)) {

            return res.status(400).json({
                message: "User is not a member of this group"
            });

        }

        // Adminالتأكد أنه ليس  بالفعل
        if (group.admins.includes(req.body.userId)) {

            return res.status(400).json({
                message: "User is already an admin"
            });

        }

        group.admins.push(req.body.userId);

        await group.save();

        res.status(200).json({

            message: "Admin assigned successfully",

            group

        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};