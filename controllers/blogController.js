const fs = require("fs");
const path = require("path");
const Blog = require("../models/Blog");

const removeImage = (imagePath) => {
    if (!imagePath) return;

    const cleanPath = imagePath.replace(/^\//, "");
    const filePath = path.join(__dirname, "..", "public", cleanPath);

    if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
    }
};

const addBlogPage = (req, res) => {
    res.render("blog/add-blog", { title: "Add Blog", error: null, user: req.user });
};

const createBlog = async (req, res) => {
    try {
        const { title, desc, authorName } = req.body;

        if (!title || !desc || !authorName) {
            return res.render("blog/add-blog", { title: "Add Blog", error: "All fields are required", user: req.user });
        }

        await Blog.create({
            title,
            desc,
            authorName,
            image: req.file ? "/uploads/" + req.file.filename : ""
        });

        return res.redirect("/blogs");
    } catch (error) {
        return res.render("blog/add-blog", { title: "Add Blog", error: "Blog not added", user: req.user });
    }
};

const viewBlogs = async (req, res) => {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.render("blog/view-blog", { title: "View Blog", blogs, user: req.user });
};

const singleBlog = async (req, res) => {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
        return res.redirect("/blogs");
    }
    res.render("blog/single-blog", { title: "Blog Details", blog, user: req.user });
};

const deleteBlog = async (req, res) => {
    const blog = await Blog.findById(req.params.id);
    if (blog) {
        removeImage(blog.image);
        await blog.deleteOne();
    }
    return res.redirect(req.body.backUrl || "/blogs");
};

module.exports = { addBlogPage, createBlog, viewBlogs, singleBlog, deleteBlog };
