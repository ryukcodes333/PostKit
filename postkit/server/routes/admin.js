const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const ScheduledPost = require("../models/ScheduledPost");
const BlogPost = require("../models/BlogPost");

function adminMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) return res.status(401).json({ error: "No token" });
  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "admin") return res.status(403).json({ error: "Admin access required" });
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}

router.post("/login", async (req, res) => {
  const { password } = req.body;
  if (!password || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Invalid admin password" });
  }
  const admin = await User.findOne({ role: "admin" });
  if (!admin) return res.status(404).json({ error: "No admin user found" });
  const token = jwt.sign({ userId: admin._id, role: "admin" }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.json({ token });
});

router.get("/users", adminMiddleware, async (req, res) => {
  const users = await User.find({}).select("-xAccessToken -xRefreshToken").sort({ createdAt: -1 });
  res.json(users);
});

router.get("/stats", adminMiddleware, async (req, res) => {
  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const [totalUsers, totalPosts, postsToday, queuedPosts] = await Promise.all([
    User.countDocuments({}),
    ScheduledPost.countDocuments({}),
    ScheduledPost.countDocuments({ createdAt: { $gte: startOfDay } }),
    ScheduledPost.countDocuments({ status: "queued" }),
  ]);
  const proUsers = await User.countDocuments({ plan: "pro" });
  const businessUsers = await User.countDocuments({ plan: "business" });
  const revenueEstimate = proUsers * 9 + businessUsers * 29;
  res.json({ totalUsers, totalPosts, postsToday, queuedPosts, proUsers, businessUsers, revenueEstimate });
});

router.post("/blog", adminMiddleware, async (req, res) => {
  try {
    const post = new BlogPost(req.body);
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/blog/:id", adminMiddleware, async (req, res) => {
  try {
    const post = await BlogPost.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!post) return res.status(404).json({ error: "Not found" });
    res.json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete("/blog/:id", adminMiddleware, async (req, res) => {
  const post = await BlogPost.findByIdAndDelete(req.params.id);
  if (!post) return res.status(404).json({ error: "Not found" });
  res.json({ success: true });
});

router.put("/users/:id/plan", adminMiddleware, async (req, res) => {
  const { plan } = req.body;
  if (!["free", "pro", "business"].includes(plan)) return res.status(400).json({ error: "Invalid plan" });
  const user = await User.findByIdAndUpdate(req.params.id, { plan }, { new: true });
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
});

module.exports = router;
