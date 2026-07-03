const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        desc: {
            type: String,
            required: true,
            trim: true
        },
        authorName: {
            type: String,
            required: true,
            trim: true
        },
        image: {
            type: String,
            default: ""
        }
    },
);

module.exports = mongoose.model("Blog", blogSchema);
