const AppError = require("../utils/AppError");
const postValidation = require("../validation/postValidation");
const Post = require("../models/Post");
const imagekit = require("../config/imagekit");

// إنشاء بوست
exports.createPost = async (req, res) => {

    try {

        let images = [];

        if (req.files) {

            for (const file of req.files) {

                const result = await imagekit.upload({
                    file: file.buffer,
                    fileName: Date.now() + file.originalname
                });

                images.push(result.url);
            }
        }

        const post = await Post.create({
            title: req.body.title,
            content: req.body.content,
            images,
            author: req.user.id,
            group: req.body.group
        });

        res.status(201).json(post);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// عرض جميع البوستات
exports.getPosts = async (req, res) => {

    try {

        const posts = await Post.find()
            .populate("author", "username email")
            .populate("group", "name");

        res.json(posts);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// عرض بوست واحد
exports.getPost = async (req, res) => {

    try {

        const post = await Post.findById(req.params.id)
            .populate("author")
            .populate("group");

        if (!post)
            return res.status(404).json({
                message: "Post not found"
            });

        res.json(post);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// تعديل بوست
exports.updatePost = async (req, res) => {

    try {

        const post = await Post.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(post);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// حذف بوست
exports.deletePost = async (req, res) => {

    try {

        await Post.findByIdAndDelete(req.params.id);

        res.json({
            message: "Post deleted successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};