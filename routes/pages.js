const router = require("express").Router();
const upload = require("../middleware/multer");
const { requireAuth, redirectIfLoggedIn } = require("../middleware/auth");
const { signinPage, signupPage, signinUser, signupUser, logout } = require("../controllers/authController");
const { addBlogPage, createBlog, viewBlogs, singleBlog, deleteBlog } = require("../controllers/blogController");

router.get("/", (req, res) => {
    if (req.userId) {
        return res.redirect("/dashboard");
    }
    return res.redirect("/auth/login");
});

router.get("/signin", redirectIfLoggedIn, signinPage);
router.post("/signin", signinUser);
router.get("/signup", redirectIfLoggedIn, signupPage);
router.post("/signup", upload.single("profileImage"), signupUser);
router.get("/logout", logout);

router.get("/dashboard", requireAuth, (req, res) => {
    res.render("dashboard", { user: req.user, title: "Dashboard" });
});

router.get("/blogs/add", requireAuth, addBlogPage);
router.post("/blogs/add", requireAuth, upload.single("image"), createBlog);
router.get("/blogs", requireAuth, viewBlogs);
router.get("/blogs/:id", requireAuth, singleBlog);
router.post("/blogs/delete/:id", requireAuth, deleteBlog);

module.exports = router;
