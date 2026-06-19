import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Calendar, BarChart2, Bot, RefreshCw, Bell, Clock,
  Shield, Zap, MessageSquare, ArrowRight, Check
} from "lucide-react";

const s = {
  hero: { padding: "96px 24px 80px", maxWidth: 1200, margin: "0 auto", display: "flex", gap: 64, alignItems: "center", flexWrap: "wrap" },
  heroLeft: { flex: "1 1 420px" },
  badge: {
    display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(124,58,237,0.12)",
    border: "1px solid rgba(124,58,237,0.3)", color: "#A78BFA", padding: "6px 14px",
    borderRadius: 100, fontSize: 13, fontWeight: 700, marginBottom: 24,
  },
  h1: { fontSize: "clamp(38px,6vw,62px)", fontWeight: 900, lineHeight: 1.1, color: "#EEEEF5", marginBottom: 20 },
  sub: { fontSize: 18, color: "#5A5A7A", lineHeight: 1.7, marginBottom: 36, maxWidth: 480 },
  ctaRow: { display: "flex", gap: 14, flexWrap: "wrap" },
  primaryBtn: {
    background: "#7C3AED", color: "#fff", fontWeight: 700, fontSize: 16,
    padding: "14px 28px", borderRadius: 10, display: "flex", alignItems: "center", gap: 8,
    transition: "background 0.2s",
  },
  secondaryBtn: {
    background: "transparent", color: "#EEEEF5", fontWeight: 700, fontSize: 16,
    padding: "14px 28px", borderRadius: 10, border: "1px solid #1C1C2E",
    display: "flex", alignItems: "center", gap: 8, transition: "border-color 0.2s",
  },
  heroRight: { flex: "1 1 340px", display: "flex", justifyContent: "center" },
  mockDash: {
    background: "#0F0F1A", border: "1px solid #1C1C2E", borderRadius: 16, padding: 24,
    width: "100%", maxWidth: 400,
  },
  mockTitle: { color: "#5A5A7A", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 16 },
  mockStat: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    background: "#08080F", borderRadius: 8, padding: "10px 14px", marginBottom: 8,
  },
  mockStatLabel: { color: "#5A5A7A", fontSize: 13 },
  mockStatVal: { color: "#A78BFA", fontWeight: 800, fontSize: 16 },
  mockPost: {
    background: "#08080F", borderRadius: 8, padding: "10px 14px", marginBottom: 6,
    borderLeft: "3px solid #7C3AED",
  },
  mockPostText: { color: "#EEEEF5", fontSize: 13, marginBottom: 4 },
  mockPostDate: { color: "#5A5A7A", fontSize: 11 },
  strip: { background: "#0F0F1A", borderTop: "1px solid #1C1C2E", borderBottom: "1px solid #1C1C2E", padding: "20px 24px" },
  stripInner: { maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "center", gap: 40, flexWrap: "wrap" },
  stripItem: { display: "flex", alignItems: "center", gap: 10, color: "#5A5A7A", fontSize: 14, fontWeight: 600 },
  stripDot: { width: 8, height: 8, borderRadius: "50%", background: "#7C3AED" },
  section: { padding: "80px 24px", maxWidth: 1200, margin: "0 auto" },
  sectionLabel: { color: "#7C3AED", fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 },
  sectionTitle: { fontSize: "clamp(28px,4vw,42px)", fontWeight: 800, color: "#EEEEF5", marginBottom: 16 },
  sectionSub: { color: "#5A5A7A", fontSize: 17, maxWidth: 560, lineHeight: 1.7 },
  featureGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, marginTop: 48 },
  featureCard: { background: "#0F0F1A", border: "1px solid #1C1C2E", borderRadius: 14, padding: 28 },
  featureIcon: {
    width: 44, height: 44, background: "rgba(124,58,237,0.15)", borderRadius: 10,
    display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18, color: "#A78BFA",
  },
  featureTitle: { color: "#EEEEF5", fontWeight: 700, fontSize: 16, marginBottom: 8 },
  featureDesc: { color: "#5A5A7A", fontSize: 14, lineHeight: 1.7 },
  howSection: { padding: "80px 24px", background: "#0F0F1A" },
  howInner: { maxWidth: 1200, margin: "0 auto", display: "flex", gap: 64, alignItems: "center", flexWrap: "wrap" },
  howLeft: { flex: "1 1 340px" },
  step: { display: "flex", gap: 16, marginBottom: 28 },
  stepNum: {
    width: 36, height: 36, borderRadius: "50%", background: "#7C3AED",
    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
    color: "#fff", fontWeight: 800, fontSize: 15,
  },
  stepContent: {},
  stepTitle: { color: "#EEEEF5", fontWeight: 700, fontSize: 16, marginBottom: 4 },
  stepDesc: { color: "#5A5A7A", fontSize: 14, lineHeight: 1.6 },
  botMockup: {
    flex: "1 1 300px", background: "#08080F", border: "1px solid #1C1C2E",
    borderRadius: 16, padding: 20, maxWidth: 360,
  },
  botHeader: { color: "#5A5A7A", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 16, textAlign: "center" },
  botMsg: { padding: "8px 12px", borderRadius: 10, fontSize: 13, lineHeight: 1.5, marginBottom: 8, maxWidth: "85%" },
  testiSection: { padding: "80px 24px", maxWidth: 1200, margin: "0 auto" },
  testiGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20, marginTop: 48 },
  testiCard: { background: "#0F0F1A", border: "1px solid #1C1C2E", borderRadius: 14, padding: 28 },
  testiQuote: { color: "#EEEEF5", fontSize: 15, lineHeight: 1.7, marginBottom: 20, fontStyle: "italic" },
  testiAuthor: { display: "flex", alignItems: "center", gap: 12 },
  avatar: {
    width: 40, height: 40, borderRadius: "50%", background: "#7C3AED",
    display: "flex", alignItems: "center", justifyContent: "center",
    color: "#fff", fontWeight: 700, fontSize: 15,
  },
  testiName: { color: "#EEEEF5", fontWeight: 700, fontSize: 14 },
  testiHandle: { color: "#5A5A7A", fontSize: 13 },
  ctaBanner: { background: "linear-gradient(135deg,#7C3AED,#6D28D9)", padding: "64px 24px", textAlign: "center" },
  bannerTitle: { fontSize: "clamp(28px,4vw,42px)", fontWeight: 800, color: "#fff", marginBottom: 12 },
  bannerSub: { color: "rgba(255,255,255,0.75)", fontSize: 17, marginBottom: 36 },
  waitlistRow: { display: "flex", gap: 10, maxWidth: 480, margin: "0 auto", flexWrap: "wrap", justifyContent: "center" },
  waitInput: {
    flex: 1, minWidth: 220, padding: "13px 18px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.2)",
    background: "rgba(255,255,255,0.1)", color: "#fff", fontSize: 15, outline: "none", fontFamily: "Nunito, sans-serif",
  },
  waitBtn: {
    background: "#fff", color: "#7C3AED", fontWeight: 800, fontSize: 15,
    padding: "13px 24px", borderRadius: 10, cursor: "pointer", border: "none", transition: "opacity 0.2s",
  },
};

const features = [
  { icon: <Calendar size={22} />, title: "Smart Scheduling", desc: "Schedule tweets days or weeks in advance. Pick optimal times or let Postkit suggest them based on your audience." },
  { icon: <BarChart2 size={22} />, title: "Post Analytics", desc: "Track impressions, likes, and retweets for every scheduled post. See what resonates and do more of it." },
  { icon: <Bot size={22} />, title: "Telegram Bot", desc: "Schedule, view your queue, and check analytics from Telegram — no app needed. Full power in a chat command." },
  { icon: <RefreshCw size={22} />, title: "Auto Repost", desc: "Repurpose your best content. Clone top-performing posts to a new scheduled time in one click." },
  { icon: <Bell size={22} />, title: "Engagement Alerts", desc: "Get notified when a post outperforms. Know when to ride the wave and keep engaging while it's hot." },
  { icon: <Clock size={22} />, title: "Best Time Engine", desc: "Postkit analyzes when your audience is most active and recommends the best time slots for max reach." },
];

const steps = [
  { title: "Connect X", desc: "Authorize Postkit with your X account via OAuth 2.0 PKCE. Secure and reversible." },
  { title: "Link Telegram", desc: "Connect your Telegram ID to control Postkit from chat — anywhere, anytime." },
  { title: "Schedule Posts", desc: "Compose posts in the dashboard or via /schedule in Telegram. Pick date and time." },
  { title: "Watch Growth", desc: "Track impressions and followers. Use /analytics in Telegram for a quick pulse check." },
];

const testimonials = [
  { quote: "I went from posting 2-3 times a week to every single day. Postkit's Telegram bot is insane — I schedule posts during my commute.", name: "Marcus Chen", handle: "@marcusgrowth", initials: "MC" },
  { quote: "Consistency was always my problem. Postkit solved it. I batch my posts on Sunday and the whole week runs itself.", name: "Priya Nair", handle: "@priyabuilds", initials: "PN" },
  { quote: "The analytics show me exactly which posts hit. I doubled down on what works and my impressions went up 3x in a month.", name: "James Okello", handle: "@jamesonX", initials: "JO" },
];

const botConvo = [
  { from: "user", text: "/schedule \"tomorrow 9am\" \"Just shipped something big. Thread below 🧵\"" },
  { from: "bot", text: "✅ Scheduled for Mon, Jun 23 2025 09:00:00 UTC\nYou have 3 posts queued." },
  { from: "user", text: "/queue" },
  { from: "bot", text: "📋 Your queue:\n1. Just shipped something big... — Jun 23 09:00\n2. Consistency beats virality... — Jun 24 08:00\n3. Three lessons from 1k followers... — Jun 25 07:00" },
  { from: "user", text: "/analytics" },
  { from: "bot", text: "📊 Your week:\n👁 Impressions: 12,400\n👥 Followers: 2,847\n📅 Posts: 7\n🗂 Queued: 3" },
];

export default function Landing() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  function handleWaitlist(e) {
    e.preventDefault();
    if (email) { setJoined(true); setEmail(""); }
  }

  return (
    <div style={{ background: "#08080F" }}>
      <Navbar />

      {/* HERO */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "96px 24px 80px", display: "flex", gap: 64, alignItems: "center", flexWrap: "wrap" }}>
        <div style={s.heroLeft}>
          <div style={s.badge}><Zap size={14} /> Early Access Open</div>
          <h1 style={s.h1}>Schedule smarter.<br />Grow faster.</h1>
          <p style={s.sub}>Postkit helps creators and brands post consistently on X, track what works, and manage everything from a dashboard or Telegram.</p>
          <div style={s.ctaRow}>
            <a href="#waitlist" style={s.primaryBtn}
              onMouseEnter={e => e.currentTarget.style.background="#6D28D9"}
              onMouseLeave={e => e.currentTarget.style.background="#7C3AED"}>
              Get early access <ArrowRight size={16} />
            </a>
            <a href="#features" style={s.secondaryBtn}
              onMouseEnter={e => e.currentTarget.style.borderColor="#A78BFA"}
              onMouseLeave={e => e.currentTarget.style.borderColor="#1C1C2E"}>
              See features
            </a>
          </div>
        </div>
        <div style={s.heroRight}>
          <div style={s.mockDash}>
            <div style={s.mockTitle}>Your Dashboard</div>
            {[["Impressions", "12,400"], ["Followers", "2,847"], ["Queued", "5"], ["This Week", "7"]].map(([l, v]) => (
              <div key={l} style={s.mockStat}>
                <span style={s.mockStatLabel}>{l}</span>
                <span style={s.mockStatVal}>{v}</span>
              </div>
            ))}
            <div style={{ marginTop: 20, marginBottom: 8 }}>
              <div style={s.mockTitle}>Post Queue</div>
              {[
                ["Just shipped something big 🧵", "Tomorrow 9:00 AM"],
                ["Consistency beats virality every time.", "Wed 8:00 AM"],
                ["3 lessons from 1k followers:", "Thu 7:00 AM"],
              ].map(([text, date]) => (
                <div key={text} style={s.mockPost}>
                  <div style={s.mockPostText}>{text}</div>
                  <div style={s.mockPostDate}>{date}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* STRIP */}
      <div style={s.strip}>
        <div style={s.stripInner}>
          {["X API v2 certified", "OAuth 2.0 secure", "Telegram connected", "Real-time analytics"].map(item => (
            <div key={item} style={s.stripItem}><div style={s.stripDot} />{item}</div>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <div id="features" style={s.section}>
        <div style={s.sectionLabel}>Features</div>
        <div style={s.sectionTitle}>Everything you need to grow</div>
        <div style={s.sectionSub}>From scheduling and analytics to a Telegram bot — Postkit gives you the tools to post like a pro without burning out.</div>
        <div style={s.featureGrid}>
          {features.map(f => (
            <div key={f.title} style={s.featureCard}>
              <div style={s.featureIcon}>{f.icon}</div>
              <div style={s.featureTitle}>{f.title}</div>
              <div style={s.featureDesc}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div style={s.howSection}>
        <div style={s.howInner}>
          <div style={s.howLeft}>
            <div style={s.sectionLabel}>How It Works</div>
            <div style={{ ...s.sectionTitle, marginBottom: 36 }}>Four steps to consistent growth</div>
            {steps.map((step, i) => (
              <div key={step.title} style={s.step}>
                <div style={s.stepNum}>{i + 1}</div>
                <div style={s.stepContent}>
                  <div style={s.stepTitle}>{step.title}</div>
                  <div style={s.stepDesc}>{step.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={s.botMockup}>
            <div style={s.botHeader}>Telegram Bot</div>
            {botConvo.map((msg, i) => (
              <div key={i} style={{
                ...s.botMsg,
                background: msg.from === "user" ? "#7C3AED" : "#1C1C2E",
                color: msg.from === "user" ? "#fff" : "#EEEEF5",
                marginLeft: msg.from === "user" ? "auto" : 0,
                whiteSpace: "pre-line",
              }}>{msg.text}</div>
            ))}
          </div>
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div style={s.testiSection}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={s.sectionLabel}>Testimonials</div>
          <div style={s.sectionTitle}>Creators who swear by it</div>
        </div>
        <div style={s.testiGrid}>
          {testimonials.map(t => (
            <div key={t.name} style={s.testiCard}>
              <div style={s.testiQuote}>"{t.quote}"</div>
              <div style={s.testiAuthor}>
                <div style={s.avatar}>{t.initials}</div>
                <div>
                  <div style={s.testiName}>{t.name}</div>
                  <div style={s.testiHandle}>{t.handle}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA BANNER */}
      <div id="waitlist" style={s.ctaBanner}>
        <div style={s.bannerTitle}>Start growing today</div>
        <div style={s.bannerSub}>Join hundreds of creators already on the waitlist.</div>
        {joined ? (
          <div style={{ color: "#fff", fontWeight: 700, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <Check size={20} /> You're on the list! We'll be in touch.
          </div>
        ) : (
          <form onSubmit={handleWaitlist} style={s.waitlistRow}>
            <input type="email" required placeholder="your@email.com" style={s.waitInput} value={email} onChange={e => setEmail(e.target.value)} />
            <button type="submit" style={s.waitBtn} onMouseEnter={e => e.target.style.opacity="0.85"} onMouseLeave={e => e.target.style.opacity="1"}>
              Join waitlist
            </button>
          </form>
        )}
      </div>

      <Footer />
    </div>
  );
}
