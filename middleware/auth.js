const User = require("../models/User");

const userCookieParser = (req, res, next) => {
    req.userId = req.cookies && req.cookies.userId ? req.cookies.userId : null;
    next();
};

const requireAuth = async (req, res, next) => {
    try {
        if (!req.userId) {
            return res.redirect("/auth/login");
        }

        const user = await User.findById(req.userId);
        if (!user) {
            res.clearCookie("userId");
            return res.redirect("/auth/login");
        }

        req.user = user;
        next();
    } catch (error) {
        res.clearCookie("userId");
        return res.redirect("/auth/login");
    }
};

const redirectIfLoggedIn = async (req, res, next) => {
    try {
        if (!req.userId) {
            return next();
        }

        const user = await User.findById(req.userId);
        if (!user) {
            res.clearCookie("userId");
            return next();
        }

        return res.redirect("/dashboard");
    } catch (error) {
        res.clearCookie("userId");
        next();
    }
};

module.exports = { userCookieParser, requireAuth, redirectIfLoggedIn };
