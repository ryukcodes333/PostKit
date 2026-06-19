const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  telegramId: { type: String, default: null },
  telegramUsername: { type: String, default: null },
  xId: { type: String, unique: true, sparse: true },
  xUsername: { type: String, default: null },
  xAccessToken: { type: String, default: null },
  xRefreshToken: { type: String, default: null },
  plan: { type: String, enum: ["free", "pro", "business"], default: "free" },
  postsThisMonth: { type: Number, default: 0 },
  monthReset: { type: Date, default: null },
  role: { type: String, enum: ["user", "admin"], default: "user" },
  email: { type: String, default: null },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("User", userSchema);
