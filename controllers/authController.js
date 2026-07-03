const User = require("../models/User");

const signinPage = (req, res) => {
    res.render("signin", { error: null, success: null });
};

const signupPage = (req, res) => {
    res.render("signup", { error: null, success: null });
};

const signupUser = async (req, res) => {
    try {
        const username = req.body["user-name"] || req.body.name;
        const { email, password } = req.body;
        const confirmPassword = req.body["confirm-password"] || req.body.confirmPassword;

        if (!username || !email || !password || !confirmPassword) {
            return res.render("signup", { error: "All fields are required", success: null });
        }

        if (password !== confirmPassword) {
            return res.render("signup", { error: "Password and confirm password do not match", success: null });
        }

        const oldUser = await User.findOne({ email });
        if (oldUser) {
            return res.render("signup", { error: "Email already registered", success: null });
        }

        await User.create({
            firstName: username,
            email,
            password,
            profileImage: req.file ? "/uploads/" + req.file.filename : "/assets/images/avatar-4.jpg"
        });

        return res.render("signin", { error: null, success: "Account created successfully. Please sign in." });
    } catch (error) {
        return res.render("signup", { error: "Signup failed", success: null });
    }
};

const signinUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.render("signin", { error: "Email and password are required", success: null });
        }

        const user = await User.findOne({ email, password });
        if (!user) {
            return res.render("signin", { error: "Invalid email or password", success: null });
        }

        res.cookie("userId", user._id.toString(), { httpOnly: true });
        return res.redirect("/dashboard");
    } catch (error) {
        return res.render("signin", { error: "Login failed", success: null });
    }
};

const logout = (req, res) => {
    res.clearCookie("userId");
    return res.redirect("/auth/login");
};

module.exports = { signinPage, signupPage, signinUser, signupUser, logout };
