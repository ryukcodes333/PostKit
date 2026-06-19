const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const ScheduledPost = require("../models/ScheduledPost");
const User = require("../models/User");

const PLAN_LIMITS = { free: 10, pro: Infinity, business: Infinity };

async function checkAndResetMonthly(user) {
  const now = new Date();
  if (!user.monthReset || now.getMonth() !== user.monthReset.getMonth() || now.getFullYear() !== user.monthReset.getFullYear()) {
    user.postsThisMonth = 0;
    user.monthReset = now;
    await user.save();
  }
}

router.post("/schedule", authMiddleware, async (req, res) => {
  try {
    const { content, scheduledAt } = req.body;
    if (!content || content.trim().length === 0) return res.status(400).json({ error: "Content is required" });
    if (content.length > 280) return res.status(400).json({ error: "Content exceeds 280 characters" });
    const schedDate = new Date(scheduledAt);
    if (!scheduledAt || schedDate <= new Date()) return res.status(400).json({ error: "scheduledAt must be a future date" });

    const user = await User.findById(req.user.userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    await checkAndResetMonthly(user);

    const limit = PLAN_LIMITS[user.plan];
    if (user.postsThisMonth >= limit) {
      return res.status(403).json({ error: `Monthly post limit reached (${limit}). Upgrade your plan.` });
    }

    const post = new ScheduledPost({ userId: user._id, content: content.trim(), scheduledAt: schedDate });
    await post.save();

    user.postsThisMonth += 1;
    await user.save();

    res.status(201).json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/", authMiddleware, async (req, res) => {
  try {
    const { status, limit = 20, page = 1 } = req.query;
    const filter = { userId: req.user.userId };
    if (status) filter.status = status;

    const total = await ScheduledPost.countDocuments(filter);
    const posts = await ScheduledPost.find(filter)
      .sort({ scheduledAt: -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    res.json({ posts, total, page: Number(page), limit: Number(limit) });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const post = await ScheduledPost.findOne({ _id: req.params.id, userId: req.user.userId });
    if (!post) return res.status(404).json({ error: "Post not found" });
    if (post.status !== "queued") return res.status(400).json({ error: "Only queued posts can be deleted" });
    await post.deleteOne();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

router.post("/:id/repost", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user || user.plan === "free") return res.status(403).json({ error: "Repost requires Pro or Business plan" });

    const original = await ScheduledPost.findOne({ _id: req.params.id, userId: req.user.userId });
    if (!original) return res.status(404).json({ error: "Post not found" });

    const schedDate = new Date(req.body.scheduledAt);
    if (!req.body.scheduledAt || schedDate <= new Date()) return res.status(400).json({ error: "scheduledAt must be a future date" });

    const newPost = new ScheduledPost({ userId: user._id, content: original.content, scheduledAt: schedDate });
    await newPost.save();

    user.postsThisMonth += 1;
    await user.save();

    res.status(201).json(newPost);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
