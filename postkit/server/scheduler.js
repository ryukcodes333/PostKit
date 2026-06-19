const cron = require("node-cron");
const { TwitterApi } = require("twitter-api-v2");
const ScheduledPost = require("./models/ScheduledPost");
const User = require("./models/User");

function startScheduler() {
  cron.schedule("* * * * *", async () => {
    try {
      const now = new Date();
      const duePosts = await ScheduledPost.find({ status: "queued", scheduledAt: { $lte: now } });
      for (const post of duePosts) {
        try {
          const user = await User.findById(post.userId);
          if (!user || !user.xAccessToken) {
            post.status = "failed";
            await post.save();
            continue;
          }
          const client = new TwitterApi(user.xAccessToken);
          const result = await client.v2.tweet(post.content);
          post.status = "posted";
          post.xPostId = result.data.id;
          await post.save();
        } catch (err) {
          if (err.code === 429) {
            console.log(`Rate limited on post ${post._id}, will retry next minute`);
          } else if (err.code === 401 || err.code === 403) {
            console.error(`Auth error for post ${post._id}:`, err.message);
            post.status = "failed";
            await post.save();
          } else {
            console.error(`Error posting ${post._id}:`, err.message);
            post.status = "failed";
            await post.save();
          }
        }
      }
    } catch (err) {
      console.error("Scheduler error:", err);
    }
  });
  console.log("Scheduler started");
}

module.exports = { startScheduler };
