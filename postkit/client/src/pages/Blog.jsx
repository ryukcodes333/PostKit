import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ArrowRight } from "lucide-react";

const posts = [
  { title: "How to grow from 0 to 1,000 followers in 60 days", category: "Growth", date: "Jun 12, 2025", readTime: "5 min read", desc: "A step-by-step breakdown of the scheduling and engagement strategy that took three indie creators from zero to four figures in just two months." },
  { title: "Why consistency beats virality every time", category: "Strategy", date: "Jun 5, 2025", readTime: "3 min read", desc: "One viral post is a fluke. A consistent posting schedule is a strategy. Here's why the slow game wins, and how to build a system around it." },
  { title: "Postkit v1.0 is live — here's what we built", category: "Product", date: "May 28, 2025", readTime: "4 min read", desc: "From idea to launch: the scheduling engine, Telegram bot, analytics layer, and the decisions we made along the way. An honest product retrospective." },
  { title: "The best times to post on X in 2025", category: "Data", date: "May 20, 2025", readTime: "6 min read", desc: "We analyzed 50,000 posts across 200 accounts. The results will change when you schedule. Spoiler: the window is smaller than you think." },
  { title: "How we built a Telegram bot that manages your Twitter", category: "Engineering", date: "May 14, 2025", readTime: "8 min read", desc: "A deep dive into Telegraf, chrono-node, and the architecture that lets you schedule tweets from a chat message — with zero friction." },
  { title: "5 creators who blew up by scheduling posts in advance", category: "Stories", date: "May 8, 2025", readTime: "5 min read", desc: "Real stories from real creators who used scheduled posting to build audiences while juggling jobs, kids, and everything else." },
];

const categoryColors = {
  Growth: "#10B981", Strategy: "#F59E0B", Product: "#7C3AED",
  Data: "#3B82F6", Engineering: "#EF4444", Stories: "#EC4899",
};

const s = {
  page: { background: "#08080F", minHeight: "100vh" },
  hero: { textAlign: "center", padding: "72px 24px 48px" },
  label: { color: "#7C3AED", fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 },
  title: { fontSize: "clamp(32px,5vw,52px)", fontWeight: 900, color: "#EEEEF5", marginBottom: 12 },
  sub: { color: "#5A5A7A", fontSize: 17 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24, maxWidth: 1100, margin: "0 auto 80px", padding: "0 24px" },
  card: { background: "#0F0F1A", border: "1px solid #1C1C2E", borderRadius: 14, padding: 28, display: "flex", flexDirection: "column" },
  categoryBadge: (cat) => ({
    display: "inline-block", padding: "3px 12px", borderRadius: 100, fontSize: 12, fontWeight: 700,
    background: (categoryColors[cat] || "#7C3AED") + "20", color: categoryColors[cat] || "#7C3AED",
    marginBottom: 14,
  }),
  cardTitle: { color: "#EEEEF5", fontWeight: 800, fontSize: 17, lineHeight: 1.4, marginBottom: 12 },
  cardMeta: { color: "#5A5A7A", fontSize: 12, marginBottom: 12 },
  cardDesc: { color: "#5A5A7A", fontSize: 14, lineHeight: 1.7, flex: 1, marginBottom: 20 },
  readMore: {
    display: "inline-flex", alignItems: "center", gap: 6, color: "#A78BFA",
    fontWeight: 700, fontSize: 14, transition: "gap 0.2s",
  },
};

export default function Blog() {
  return (
    <div style={s.page}>
      <Navbar />
      <div style={s.hero}>
        <div style={s.label}>Blog</div>
        <div style={s.title}>The Postkit Blog</div>
        <div style={s.sub}>Growth tips, product updates, and creator stories.</div>
      </div>
      <div style={s.grid}>
        {posts.map(post => (
          <div key={post.title} style={s.card}>
            <div style={s.categoryBadge(post.category)}>{post.category}</div>
            <div style={s.cardTitle}>{post.title}</div>
            <div style={s.cardMeta}>{post.date} · {post.readTime}</div>
            <div style={s.cardDesc}>{post.desc}</div>
            <a href="#" style={s.readMore}
              onMouseEnter={e => e.currentTarget.style.gap="10px"}
              onMouseLeave={e => e.currentTarget.style.gap="6px"}>
              Read more <ArrowRight size={15} />
            </a>
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
}
