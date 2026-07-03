const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const { authRouter } = require("./routes/auth/authRoutes");
const { userCookieParser } = require("./middleware/auth");

const app = express();
const port = process.env.PORT || 3000;

connectDB();

app.set("view engine", "ejs");
app.set("views",  "views");

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(userCookieParser);
app.use(express.static(path.join(__dirname, "public")));

app.use("/auth", authRouter);
app.use("/", require("./routes/pages"));

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
