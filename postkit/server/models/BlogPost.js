const mongoose = require("mongoose");
const slugify = require("slugify");

const blogPostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, unique: true },
  category: { type: String, required: true },
  content: { type: String, required: true },
  readTime: { type: String, default: "3 min read" },
  author: { type: String, default: "Postkit Team" },
  published: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

blogPostSchema.pre("save", function (next) {
  if (this.isModified("title")) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

module.exports = mongoose.model("BlogPost", blogPostSchema);
