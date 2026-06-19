const mongoose = require("mongoose");

const scheduledPostSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  content: { type: String, required: true, maxlength: 280 },
  scheduledAt: { type: Date, required: true },
  status: { type: String, enum: ["queued", "posted", "failed"], default: "queued" },
  xPostId: { type: String, default: null },
  impressions: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
  retweets: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("ScheduledPost", scheduledPostSchema);
