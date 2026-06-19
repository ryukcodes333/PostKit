const express = require("express");
const router = express.Router();
const crypto = require("crypto");
const { TwitterApi } = require("twitter-api-v2");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const authMiddleware = require("../middleware/auth");

const pkceMap = new Map();

function base64URLEncode(buf) {
  return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}

function sha256(plain) {
  return crypto.createHash("sha256").update(plain).digest();
}

router.get("/x", (req, res) => {
  const { tid } = req.query;
  const codeVerifier = base64URLEncode(crypto.randomBytes(32));
  const codeChallenge = base64URLEncode(sha256(codeVerifier));
  const state = base64URLEncode(crypto.randomBytes(16)) + (tid ? `__tid__${tid}` : "");

  pkceMap.set(state, codeVerifier);

  const params = new URLSearchParams({
    response_type: "code",
    client_id: process.env.X_CLIENT_ID,
    redirect_uri: process.env.X_CALLBACK_URL,
    scope: "tweet.read tweet.write users.read offline.access",
    state,
    code_challenge: codeChallenge,
    code_challenge_method: "S256",
  });

  res.redirect(`https://twitter.com/i/oauth2/authorize?${params}`);
});

router.get("/x/callback", async (req, res) => {
  const { state, code } = req.query;
  const codeVerifier = pkceMap.get(state);
  if (!codeVerifier) return res.status(400).json({ error: "Invalid state" });
  pkceMap.delete(state);

  let telegramId = null;
  if (state.includes("__tid__")) {
    telegramId = state.split("__tid__")[1];
  }

  try {
    const client = new TwitterApi({
      clientId: process.env.X_CLIENT_ID,
      clientSecret: process.env.X_CLIENT_SECRET,
    });

    const { accessToken, refreshToken } = await client.loginWithOAuth2({
      code,
      codeVerifier,
      redirectUri: process.env.X_CALLBACK_URL,
    });

    const userClient = new TwitterApi(accessToken);
    const me = await userClient.v2.me();
    const { id: xId, username: xUsername } = me.data;

    const updateData = {
      xAccessToken: accessToken,
      xRefreshToken: refreshToken,
      xUsername,
    };
    if (telegramId) updateData.telegramId = telegramId;

    const user = await User.findOneAndUpdate(
      { xId },
      { $set: updateData },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    if (!user.xId) {
      user.xId = xId;
      await user.save();
    }

    const token = jwt.sign(
      { userId: user._id, xId, xUsername, plan: user.plan, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "30d" }
    );

    res.redirect(`${process.env.CLIENT_URL}/dashboard?token=${token}`);
  } catch (err) {
    console.error("OAuth callback error:", err);
    res.redirect(`${process.env.CLIENT_URL}?error=auth_failed`);
  }
});

router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select("-xAccessToken -xRefreshToken");
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
