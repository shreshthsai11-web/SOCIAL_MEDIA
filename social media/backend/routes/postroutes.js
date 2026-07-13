const express = require("express");
const Post = require("../models/Post");
const Comment = require("../models/Comment");
const auth = require("../middleware/auth");

const router = express.Router();

// Create Post
router.post("/", auth, async (req, res) => {

    const post = new Post({
        user: req.user.id,
        content: req.body.content,
        image: req.body.image
    });

    await post.save();

    res.json(post);

});

// Get All Posts
router.get("/", async (req, res) => {

    const posts = await Post.find()
    .populate("user","name profileImage")
    .sort({createdAt:-1});

    res.json(posts);

});

// Like Post
router.post("/:id/like", auth, async(req,res)=>{

    const post = await Post.findById(req.params.id);

    if(!post.likes.includes(req.user.id)){
        post.likes.push(req.user.id);
    }

    await post.save();

    res.json({
        message:"Post Liked"
    });

});

// Comment
router.post("/:id/comment", auth, async(req,res)=>{

    const comment = new Comment({

        post:req.params.id,

        user:req.user.id,

        comment:req.body.comment

    });

    await comment.save();

    res.json({
        message:"Comment Added"
    });

});

module.exports = router;
router.delete("/:id", auth, async (req, res) => {

    const post = await Post.findById(req.params.id);

    if (!post) {
        return res.json({
            message: "Post Not Found"
        });
    }

    if (post.user.toString() !== req.user.id) {
        return res.json({
            message: "Unauthorized"
        });
    }

    await Post.findByIdAndDelete(req.params.id);

    res.json({
        message: "Post Deleted"
    });

});
//edit post

router.put("/:id", auth, async (req, res) => {

    const post = await Post.findById(req.params.id);

    if (!post) {
        return res.json({
            message: "Post Not Found"
        });
    }

    if (post.user.toString() !== req.user.id) {
        return res.json({
            message: "Unauthorized"
        });
    }

    post.content = req.body.content;

    await post.save();

    res.json(post);

});

router.get("/:id/comments", async (req, res) => {

    const comments = await Comment.find({
        post: req.params.id
    }).populate("user", "name");

    res.json(comments);

});