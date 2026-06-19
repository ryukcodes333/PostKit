import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { BookOpen, Plug, Bot, CalendarClock, BarChart2, Code, HelpCircle } from "lucide-react";

const sections = [
  { id: "getting-started", label: "Getting Started", icon: <BookOpen size={16} /> },
  { id: "connecting-x", label: "Connecting X", icon: <Plug size={16} /> },
  { id: "telegram-bot", label: "Telegram Bot", icon: <Bot size={16} /> },
  { id: "scheduling", label: "Scheduling Posts", icon: <CalendarClock size={16} /> },
  { id: "analytics", label: "Analytics", icon: <BarChart2 size={16} /> },
  { id: "api", label: "API Reference", icon: <Code size={16} /> },
  { id: "faq", label: "FAQ", icon: <HelpCircle size={16} /> },
];

const content = {
  "getting-started": (
    <div>
      <h2 style={{ fontSize: 28, fontWeight: 800, color: "#EEEEF5", marginBottom: 12 }}>Getting Started</h2>
      <p style={{ color: "#5A5A7A", lineHeight: 1.8, marginBottom: 24 }}>
        Postkit is an X (Twitter) growth tool with a Telegram bot. Get up and running in under 5 minutes.
      </p>
      <h3 style={{ color: "#EEEEF5", fontWeight: 700, fontSize: 18, marginBottom: 12 }}>Quick Start</h3>
      <ol style={{ color: "#5A5A7A", paddingLeft: 20, lineHeight: 2, marginBottom: 24 }}>
        <li>Create an account by clicking <strong style={{ color: "#A78BFA" }}>Get early access</strong> on the homepage</li>
        <li>Connect your X account via OAuth — takes about 30 seconds</li>
        <li>Optionally link your Telegram account via the connect page</li>
        <li>Go to the Dashboard and compose your first scheduled post</li>
        <li>Watch the queue run on autopilot</li>
      </ol>
      <h3 style={{ color: "#EEEEF5", fontWeight: 700, fontSize: 18, marginBottom: 12 }}>Telegram Bot Commands</h3>
      <div style={{ background: "#08080F", border: "1px solid #1C1C2E", borderRadius: 10, padding: 20, fontFamily: "monospace", fontSize: 13, color: "#A78BFA", lineHeight: 2 }}>
        <div>/start — Connect your account</div>
        <div>/schedule "time" "content" — Schedule a post</div>
        <div>/queue — View your queued posts</div>
        <div>/cancel [number] — Cancel a post</div>
        <div>/analytics — View your stats</div>
        <div>/help — Show all commands</div>
      </div>
      <p style={{ color: "#5A5A7A", marginTop: 20, lineHeight: 1.8 }}>
        Navigate to other sections using the sidebar for detailed documentation on each feature.
      </p>
    </div>
  ),
  "connecting-x": (
    <div>
      <h2 style={{ fontSize: 28, fontWeight: 800, color: "#EEEEF5", marginBottom: 12 }}>Connecting X</h2>
      <p style={{ color: "#5A5A7A", lineHeight: 1.8, marginBottom: 20 }}>Postkit uses X's official OAuth 2.0 PKCE flow — the most secure way to authorize third-party apps. We never see your password.</p>
      <h3 style={{ color: "#EEEEF5", fontWeight: 700, fontSize: 18, marginBottom: 12 }}>Steps</h3>
      <ol style={{ color: "#5A5A7A", paddingLeft: 20, lineHeight: 2, marginBottom: 20 }}>
        <li>Click <strong style={{ color: "#A78BFA" }}>Connect with X</strong> on the dashboard or connect page</li>
        <li>You'll be redirected to twitter.com to authorize the app</li>
        <li>Grant the requested permissions: read tweets, write tweets, read profile</li>
        <li>You'll be redirected back to Postkit automatically</li>
      </ol>
      <h3 style={{ color: "#EEEEF5", fontWeight: 700, fontSize: 18, marginBottom: 12 }}>Permissions Requested</h3>
      <ul style={{ color: "#5A5A7A", paddingLeft: 20, lineHeight: 2 }}>
        <li><code style={{ color: "#A78BFA" }}>tweet.read</code> — read your timeline and tweet data</li>
        <li><code style={{ color: "#A78BFA" }}>tweet.write</code> — post tweets on your behalf</li>
        <li><code style={{ color: "#A78BFA" }}>users.read</code> — fetch your profile and follower count</li>
        <li><code style={{ color: "#A78BFA" }}>offline.access</code> — stay connected without re-authorizing</li>
      </ul>
    </div>
  ),
  "telegram-bot": (
    <div>
      <h2 style={{ fontSize: 28, fontWeight: 800, color: "#EEEEF5", marginBottom: 12 }}>Telegram Bot</h2>
      <p style={{ color: "#5A5A7A", lineHeight: 1.8, marginBottom: 20 }}>The Postkit Telegram bot lets you control your scheduling from any device — no app needed. Just chat with the bot.</p>
      <h3 style={{ color: "#EEEEF5", fontWeight: 700, fontSize: 18, marginBottom: 12 }}>Connecting Telegram</h3>
      <ol style={{ color: "#5A5A7A", paddingLeft: 20, lineHeight: 2, marginBottom: 20 }}>
        <li>Search for <strong style={{ color: "#A78BFA" }}>@PostkitBot</strong> on Telegram</li>
        <li>Send <code style={{ color: "#A78BFA" }}>/start</code></li>
        <li>Click the connect link in the bot's response</li>
        <li>Authorize with X — the bot will link your accounts automatically</li>
      </ol>
      <h3 style={{ color: "#EEEEF5", fontWeight: 700, fontSize: 18, marginBottom: 12 }}>Scheduling via Telegram</h3>
      <div style={{ background: "#08080F", border: "1px solid #1C1C2E", borderRadius: 10, padding: 20, fontFamily: "monospace", fontSize: 13, color: "#A78BFA", lineHeight: 2.2 }}>
        <div style={{ color: "#5A5A7A" }}># Schedule a post</div>
        <div>/schedule "tomorrow 9am" "Just shipped something big."</div>
        <div style={{ color: "#5A5A7A", marginTop: 8 }}># Other time formats</div>
        <div>/schedule "in 2 hours" "Check this out."</div>
        <div>/schedule "next monday 8am" "Weekly thread:"</div>
      </div>
    </div>
  ),
  "scheduling": (
    <div>
      <h2 style={{ fontSize: 28, fontWeight: 800, color: "#EEEEF5", marginBottom: 12 }}>Scheduling Posts</h2>
      <p style={{ color: "#5A5A7A", lineHeight: 1.8, marginBottom: 20 }}>Postkit checks for due posts every minute and publishes them automatically using your X access token.</p>
      <h3 style={{ color: "#EEEEF5", fontWeight: 700, fontSize: 18, marginBottom: 12 }}>Post Limits by Plan</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 24 }}>
        {[["Free", "10/month"], ["Pro", "Unlimited"], ["Business", "Unlimited"]].map(([plan, limit]) => (
          <div key={plan} style={{ background: "#08080F", border: "1px solid #1C1C2E", borderRadius: 8, padding: 16 }}>
            <div style={{ color: "#A78BFA", fontWeight: 700, marginBottom: 4 }}>{plan}</div>
            <div style={{ color: "#EEEEF5", fontWeight: 800, fontSize: 18 }}>{limit}</div>
          </div>
        ))}
      </div>
      <h3 style={{ color: "#EEEEF5", fontWeight: 700, fontSize: 18, marginBottom: 12 }}>Post Statuses</h3>
      <ul style={{ color: "#5A5A7A", paddingLeft: 20, lineHeight: 2 }}>
        <li><strong style={{ color: "#A78BFA" }}>Queued</strong> — waiting to be posted at the scheduled time</li>
        <li><strong style={{ color: "#10B981" }}>Posted</strong> — successfully published to X</li>
        <li><strong style={{ color: "#EF4444" }}>Failed</strong> — an error occurred (auth or API issue)</li>
      </ul>
    </div>
  ),
  "analytics": (
    <div>
      <h2 style={{ fontSize: 28, fontWeight: 800, color: "#EEEEF5", marginBottom: 12 }}>Analytics</h2>
      <p style={{ color: "#5A5A7A", lineHeight: 1.8, marginBottom: 20 }}>Track your growth with real-time stats fetched from the X API.</p>
      <h3 style={{ color: "#EEEEF5", fontWeight: 700, fontSize: 18, marginBottom: 12 }}>Available Metrics</h3>
      <ul style={{ color: "#5A5A7A", paddingLeft: 20, lineHeight: 2 }}>
        <li><strong style={{ color: "#A78BFA" }}>Impressions</strong> — total impressions across all posts</li>
        <li><strong style={{ color: "#A78BFA" }}>Followers</strong> — live count fetched from X API</li>
        <li><strong style={{ color: "#A78BFA" }}>Posts this week</strong> — scheduled posts in the last 7 days</li>
        <li><strong style={{ color: "#A78BFA" }}>Queued</strong> — posts waiting to be published</li>
        <li><strong style={{ color: "#A78BFA" }}>Top post</strong> — highest-impression post</li>
        <li><strong style={{ color: "#A78BFA" }}>Daily chart</strong> — impressions per day for the last 7 days</li>
      </ul>
    </div>
  ),
  "api": (
    <div>
      <h2 style={{ fontSize: 28, fontWeight: 800, color: "#EEEEF5", marginBottom: 12 }}>API Reference</h2>
      <p style={{ color: "#5A5A7A", lineHeight: 1.8, marginBottom: 24 }}>All endpoints require a Bearer JWT token in the Authorization header unless noted.</p>
      {[
        ["GET", "/auth/x", "Initiate X OAuth 2.0 PKCE flow"],
        ["GET", "/auth/x/callback", "OAuth callback — redirects to dashboard with token"],
        ["GET", "/auth/me", "Get current user profile"],
        ["POST", "/posts/schedule", "Schedule a new post"],
        ["GET", "/posts", "List posts (status, limit, page query params)"],
        ["DELETE", "/posts/:id", "Delete a queued post"],
        ["POST", "/posts/:id/repost", "Repost (Pro/Business)"],
        ["GET", "/analytics", "Get analytics summary"],
        ["GET", "/health", "Health check (no auth)"],
      ].map(([method, path, desc]) => (
        <div key={path} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 12, flexWrap: "wrap" }}>
          <span style={{ background: method === "GET" ? "#3B82F620" : method === "POST" ? "#10B98120" : "#EF444420", color: method === "GET" ? "#3B82F6" : method === "POST" ? "#10B981" : "#EF4444", fontWeight: 700, fontSize: 12, padding: "3px 10px", borderRadius: 6, flexShrink: 0 }}>{method}</span>
          <code style={{ color: "#A78BFA", fontSize: 13, flex: 1 }}>{path}</code>
          <span style={{ color: "#5A5A7A", fontSize: 13 }}>{desc}</span>
        </div>
      ))}
    </div>
  ),
  "faq": (
    <div>
      <h2 style={{ fontSize: 28, fontWeight: 800, color: "#EEEEF5", marginBottom: 24 }}>FAQ</h2>
      {[
        ["Does Postkit post while I'm offline?", "Yes — the scheduler runs on the server every minute. Your posts go out whether your browser is open or not."],
        ["What happens if my X token expires?", "Postkit uses offline.access to refresh tokens automatically. If a token is permanently revoked, the post will be marked as failed."],
        ["Can I schedule threads?", "Not yet — thread scheduling is on the roadmap. For now, each post is a single tweet."],
        ["Is there a mobile app?", "Not yet. The Telegram bot is the mobile experience. A native app is planned for later."],
        ["How do I delete my account?", "Email hello@postkit.io and we'll delete your data within 24 hours."],
      ].map(([q, a]) => (
        <div key={q} style={{ marginBottom: 24, borderBottom: "1px solid #1C1C2E", paddingBottom: 24 }}>
          <div style={{ color: "#EEEEF5", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{q}</div>
          <div style={{ color: "#5A5A7A", lineHeight: 1.8 }}>{a}</div>
        </div>
      ))}
    </div>
  ),
};

const s = {
  page: { background: "#08080F", minHeight: "100vh" },
  hero: { textAlign: "center", padding: "64px 24px 40px" },
  label: { color: "#7C3AED", fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 },
  title: { fontSize: "clamp(28px,4vw,44px)", fontWeight: 900, color: "#EEEEF5" },
  layout: { display: "flex", maxWidth: 1100, margin: "0 auto 80px", padding: "0 24px", gap: 40, alignItems: "flex-start" },
  sidebar: { width: 220, flexShrink: 0, position: "sticky", top: 80 },
  sidebarItem: (active) => ({
    display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 8, cursor: "pointer",
    background: active ? "rgba(124,58,237,0.15)" : "transparent", color: active ? "#A78BFA" : "#5A5A7A",
    fontWeight: 600, fontSize: 14, marginBottom: 4, transition: "all 0.15s", border: "none", width: "100%", textAlign: "left",
  }),
  content: { flex: 1, background: "#0F0F1A", border: "1px solid #1C1C2E", borderRadius: 14, padding: 36, lineHeight: 1.8 },
};

export default function Docs() {
  const [active, setActive] = useState("getting-started");
  return (
    <div style={s.page}>
      <Navbar />
      <div style={s.hero}>
        <div style={s.label}>Documentation</div>
        <div style={s.title}>Postkit Docs</div>
      </div>
      <div style={s.layout}>
        <nav style={s.sidebar}>
          {sections.map(sec => (
            <button key={sec.id} style={s.sidebarItem(active === sec.id)} onClick={() => setActive(sec.id)}>
              {sec.icon} {sec.label}
            </button>
          ))}
        </nav>
        <div style={s.content}>{content[active]}</div>
      </div>
      <Footer />
    </div>
  );
}
