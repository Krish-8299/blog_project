const authRouter = require("express").Router();
const upload = require("../../middleware/multer");
const { signinPage, signupPage, signinUser, signupUser, logout } = require("../../controllers/authController");
const { redirectIfLoggedIn } = require("../../middleware/auth");

const profileUpload = upload.single("profileImage");

authRouter.get("/login", redirectIfLoggedIn, signinPage);
authRouter.post("/login", signinUser);
authRouter.get("/register", redirectIfLoggedIn, signupPage);
authRouter.post("/register", profileUpload, signupUser);
authRouter.get("/logout", logout);

module.exports = { authRouter };
