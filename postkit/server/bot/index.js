const { Telegraf } = require("telegraf");
const chrono = require("chrono-node");
const ScheduledPost = require("../models/ScheduledPost");
const User = require("../models/User");

const PLAN_LIMITS = { free: 10, pro: Infinity, business: Infinity };

function formatDate(d) {
  return d.toUTCString().replace(" GMT", " UTC");
}

async function getAnalytics(user) {
  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const [total, thisWeek, queued, allPosts] = await Promise.all([
    ScheduledPost.countDocuments({ userId: user._id }),
    ScheduledPost.countDocuments({ userId: user._id, createdAt: { $gte: sevenDaysAgo } }),
    ScheduledPost.countDocuments({ userId: user._id, status: "queued" }),
    ScheduledPost.find({ userId: user._id }),
  ]);
  const totalImpressions = allPosts.reduce((sum, p) => sum + (p.impressions || 0), 0);
  return { total, thisWeek, queued, totalImpressions };
}

function startBot() {
  if (!process.env.TELEGRAM_BOT_TOKEN) {
    console.warn("No TELEGRAM_BOT_TOKEN set, skipping bot");
    return null;
  }
  const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);

  bot.command("start", async (ctx) => {
    const telegramId = String(ctx.from.id);
    const user = await User.findOne({ telegramId });
    if (!user) {
      await ctx.reply(
        `👋 Welcome to Postkit!\n\nConnect your X account to get started:\n${process.env.CLIENT_URL}/connect?tid=${telegramId}`
      );
    } else {
      await ctx.reply(`👋 Welcome back @${user.xUsername}!\nUse /help to see available commands.`);
    }
  });

  bot.command("schedule", async (ctx) => {
    const telegramId = String(ctx.from.id);
    const user = await User.findOne({ telegramId });
    if (!user) {
      return ctx.reply(`Connect your X account first:\n${process.env.CLIENT_URL}/connect?tid=${telegramId}`);
    }

    const text = ctx.message.text.replace("/schedule", "").trim();
    const match = text.match(/^"([^"]+)"\s+"([^"]+)"$/) || text.match(/^(\S+)\s+"([^"]+)"$/);
    if (!match) {
      return ctx.reply('Usage: /schedule "tomorrow 9am" "Your post content here"');
    }
    const [, timeStr, content] = match;
    if (content.length > 280) return ctx.reply("Content exceeds 280 characters.");

    const parsedDate = chrono.parseDate(timeStr);
    if (!parsedDate || parsedDate <= new Date()) {
      return ctx.reply("Could not parse time or time is in the past. Try: \"tomorrow 9am\" or \"in 2 hours\"");
    }

    const now = new Date();
    if (!user.monthReset || now.getMonth() !== user.monthReset.getMonth()) {
      user.postsThisMonth = 0;
      user.monthReset = now;
      await user.save();
    }

    const limit = PLAN_LIMITS[user.plan];
    if (user.postsThisMonth >= limit) {
      return ctx.reply(`You've hit your monthly limit (${limit} posts). Upgrade at ${process.env.CLIENT_URL}/pricing`);
    }

    const post = new ScheduledPost({ userId: user._id, content, scheduledAt: parsedDate });
    await post.save();
    user.postsThisMonth += 1;
    await user.save();

    const queuedCount = await ScheduledPost.countDocuments({ userId: user._id, status: "queued" });
    await ctx.reply(`✅ Scheduled for ${formatDate(parsedDate)}\nYou have ${queuedCount} post${queuedCount !== 1 ? "s" : ""} queued.`);
  });

  bot.command("queue", async (ctx) => {
    const telegramId = String(ctx.from.id);
    const user = await User.findOne({ telegramId });
    if (!user) return ctx.reply("Connect your X account first.");

    const posts = await ScheduledPost.find({ userId: user._id, status: "queued" }).sort({ scheduledAt: 1 });
    if (!posts.length) return ctx.reply("No posts queued. Use /schedule to add one.");

    const lines = posts.map((p, i) => {
      const preview = p.content.length > 60 ? p.content.slice(0, 57) + "..." : p.content;
      const d = new Date(p.scheduledAt);
      return `${i + 1}. ${preview} — ${d.toUTCString().replace(" GMT", " UTC")}`;
    });
    await ctx.reply(`📋 Your queue:\n\n${lines.join("\n")}`);
  });

  bot.command("analytics", async (ctx) => {
    const telegramId = String(ctx.from.id);
    const user = await User.findOne({ telegramId });
    if (!user) return ctx.reply("Connect your X account first.");

    const { total, thisWeek, queued, totalImpressions } = await getAnalytics(user);
    await ctx.reply(
      `📊 Your stats:\n\n👁 Impressions: ${totalImpressions}\n📅 Posts this week: ${thisWeek}\n🗂 Queued: ${queued}\n📝 Total posts: ${total}`
    );
  });

  bot.command("cancel", async (ctx) => {
    const telegramId = String(ctx.from.id);
    const user = await User.findOne({ telegramId });
    if (!user) return ctx.reply("Connect your X account first.");

    const text = ctx.message.text.replace("/cancel", "").trim();
    const num = parseInt(text, 10);
    if (isNaN(num) || num < 1) return ctx.reply("Usage: /cancel [number] — get the number from /queue");

    const posts = await ScheduledPost.find({ userId: user._id, status: "queued" }).sort({ scheduledAt: 1 });
    const post = posts[num - 1];
    if (!post) return ctx.reply("Post not found. Check the number with /queue.");

    await ScheduledPost.findByIdAndDelete(post._id);
    await ctx.reply(`❌ Post cancelled.`);
  });

  bot.command("help", async (ctx) => {
    await ctx.reply(
      `🤖 Postkit Bot Commands:\n\n` +
      `/start — Connect your account\n` +
      `/schedule "time" "content" — Schedule a post\n  Example: /schedule "tomorrow 9am" "Just shipped something big."\n` +
      `/queue — View your queued posts\n` +
      `/cancel [number] — Cancel a queued post\n` +
      `/analytics — View your stats\n` +
      `/help — Show this message\n\n` +
      `🔗 Dashboard: ${process.env.CLIENT_URL}`
    );
  });

  bot.launch();
  console.log("Telegram bot started");

  process.once("SIGINT", () => bot.stop("SIGINT"));
  process.once("SIGTERM", () => bot.stop("SIGTERM"));

  return bot;
}

module.exports = { startBot };
