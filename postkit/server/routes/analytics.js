const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const ScheduledPost = require("../models/ScheduledPost");
const User = require("../models/User");
const { TwitterApi } = require("twitter-api-v2");

router.get("/", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    const [totalPosts, allPosts, postsThisWeek, queuedCount, topPost] = await Promise.all([
      ScheduledPost.countDocuments({ userId }),
      ScheduledPost.find({ userId }),
      ScheduledPost.countDocuments({ userId, createdAt: { $gte: sevenDaysAgo } }),
      ScheduledPost.countDocuments({ userId, status: "queued" }),
      ScheduledPost.findOne({ userId }).sort({ impressions: -1 }),
    ]);

    const totalImpressions = allPosts.reduce((sum, p) => sum + (p.impressions || 0), 0);

    const dailyImpressions = [];
    for (let i = 6; i >= 0; i--) {
      const day = new Date(now);
      day.setDate(day.getDate() - i);
      day.setHours(0, 0, 0, 0);
      const nextDay = new Date(day);
      nextDay.setDate(nextDay.getDate() + 1);
      const dayPosts = allPosts.filter(p => p.createdAt >= day && p.createdAt < nextDay);
      const dayImpressions = dayPosts.reduce((sum, p) => sum + (p.impressions || 0), 0);
      dailyImpressions.push({ date: day.toISOString().slice(0, 10), impressions: dayImpressions });
    }

    let followerCount = 0;
    if (user.xAccessToken) {
      try {
        const client = new TwitterApi(user.xAccessToken);
        const me = await client.v2.me({ "user.fields": ["public_metrics"] });
        followerCount = me.data.public_metrics?.followers_count || 0;
      } catch (_) {}
    }

    res.json({ totalPosts, totalImpressions, postsThisWeek, queuedCount, topPost, followerCount, dailyImpressions });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
