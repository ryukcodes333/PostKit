require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { startScheduler } = require("./scheduler");
const { startBot } = require("./bot/index");
const User = require("./models/User");

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());

app.use("/auth", require("./routes/auth"));
app.use("/posts", require("./routes/posts"));
app.use("/analytics", require("./routes/analytics"));
app.use("/admin", require("./routes/admin"));

app.get("/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

async function seedAdmin() {
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail) return;
  const existing = await User.findOne({ role: "admin" });
  if (!existing) {
    await User.create({ email: adminEmail, role: "admin" });
    console.log(`Admin user seeded for ${adminEmail}`);
  }
}

const PORT = process.env.PORT || 3001;

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected");
    await seedAdmin();
    startScheduler();
    startBot();
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });
