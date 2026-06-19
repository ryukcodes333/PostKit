import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Repeat2, Eye, Zap, Check } from "lucide-react";

const s = {
  page: { background: "#08080F", minHeight: "100vh" },
  hero: { padding: "80px 24px 64px", maxWidth: 760, margin: "0 auto", textAlign: "center" },
  label: { color: "#7C3AED", fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, marginBottom: 16 },
  title: { fontSize: "clamp(32px,5vw,52px)", fontWeight: 900, color: "#EEEEF5", marginBottom: 20 },
  story: { padding: "0 24px 80px", maxWidth: 760, margin: "0 auto" },
  storyTitle: { fontSize: 24, fontWeight: 800, color: "#EEEEF5", marginBottom: 16 },
  p: { color: "#5A5A7A", lineHeight: 1.9, fontSize: 16, marginBottom: 18 },
  values: { background: "#0F0F1A", borderTop: "1px solid #1C1C2E", borderBottom: "1px solid #1C1C2E", padding: "64px 24px" },
  valInner: { maxWidth: 960, margin: "0 auto" },
  valLabel: { color: "#7C3AED", fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, marginBottom: 12, textAlign: "center" },
  valTitle: { fontSize: 32, fontWeight: 800, color: "#EEEEF5", marginBottom: 40, textAlign: "center" },
  valGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 },
  valCard: { background: "#08080F", border: "1px solid #1C1C2E", borderRadius: 14, padding: 28 },
  valIcon: {
    width: 44, height: 44, borderRadius: 10, background: "rgba(124,58,237,0.15)",
    display: "flex", alignItems: "center", justifyContent: "center", color: "#A78BFA", marginBottom: 16,
  },
  valName: { color: "#EEEEF5", fontWeight: 700, fontSize: 17, marginBottom: 8 },
  valDesc: { color: "#5A5A7A", fontSize: 14, lineHeight: 1.7 },
  team: { padding: "64px 24px 80px", maxWidth: 760, margin: "0 auto", textAlign: "center" },
  teamTitle: { fontSize: 28, fontWeight: 800, color: "#EEEEF5", marginBottom: 36 },
  teamCard: {
    background: "#0F0F1A", border: "1px solid #1C1C2E", borderRadius: 16, padding: 32,
    display: "flex", flexDirection: "column", alignItems: "center", maxWidth: 320, margin: "0 auto",
  },
  avatar: {
    width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg,#7C3AED,#A78BFA)",
    display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 24, marginBottom: 16,
  },
  founderName: { color: "#EEEEF5", fontWeight: 800, fontSize: 18, marginBottom: 4 },
  founderRole: { color: "#7C3AED", fontWeight: 600, fontSize: 13, marginBottom: 12 },
  founderBio: { color: "#5A5A7A", fontSize: 14, lineHeight: 1.7, textAlign: "center" },
  cta: { background: "linear-gradient(135deg,#7C3AED22,#6D28D911)", border: "1px solid #1C1C2E", margin: "0 24px 80px", borderRadius: 16, padding: "48px 24px", textAlign: "center", maxWidth: 760, marginLeft: "auto", marginRight: "auto" },
  ctaTitle: { fontSize: 26, fontWeight: 800, color: "#EEEEF5", marginBottom: 12 },
  ctaSub: { color: "#5A5A7A", fontSize: 15, marginBottom: 24 },
  ctaBtn: { background: "#7C3AED", color: "#fff", fontWeight: 700, fontSize: 15, padding: "12px 28px", borderRadius: 10, cursor: "pointer", border: "none" },
};

const values = [
  { icon: <Repeat2 size={22} />, name: "Consistency", desc: "Consistent posting is the single biggest lever for growth on X. Every Postkit feature is designed to make it easier." },
  { icon: <Eye size={22} />, name: "Transparency", desc: "No dark patterns. No hiding analytics behind paywalls. You can always see exactly what Postkit is doing with your account." },
  { icon: <Zap size={22} />, name: "Simplicity", desc: "A scheduling tool shouldn't need a manual. If you need to read docs to use a feature, we haven't built it well enough yet." },
];

export default function About() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  return (
    <div style={s.page}>
      <Navbar />

      <div style={s.hero}>
        <div style={s.label}>About</div>
        <h1 style={s.title}>Built by a creator, for creators</h1>
      </div>

      <div style={s.story}>
        <h2 style={s.storyTitle}>Why Postkit exists</h2>
        <p style={s.p}>I built Postkit because I kept running into the same problem: I knew what to post, I just couldn't stay consistent. Work, life, distractions — the week would pass and I'd realize I hadn't posted in five days. Then I'd panic-post something half-baked.</p>
        <p style={s.p}>The existing tools were either too complex (built for teams of 10), too expensive (enterprise pricing for a solo creator), or didn't have the one thing I actually needed: a way to schedule from my phone while I was on the train. That's where the Telegram bot came from.</p>
        <p style={s.p}>Postkit is deliberately opinionated. It does one thing — helps you post consistently on X and track what works — and it does it as simply as possible. No bloat, no dashboard overload, no features you'll never use.</p>
      </div>

      <div style={s.values}>
        <div style={s.valInner}>
          <div style={s.valLabel}>Our values</div>
          <div style={s.valTitle}>What we stand for</div>
          <div style={s.valGrid}>
            {values.map(v => (
              <div key={v.name} style={s.valCard}>
                <div style={s.valIcon}>{v.icon}</div>
                <div style={s.valName}>{v.name}</div>
                <div style={s.valDesc}>{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={s.team}>
        <div style={s.teamTitle}>The team</div>
        <div style={s.teamCard}>
          <div style={s.avatar}>A</div>
          <div style={s.founderName}>Alex Rivera</div>
          <div style={s.founderRole}>Founder & Builder</div>
          <div style={s.founderBio}>Full-stack developer and creator who grew an X account from 0 to 8k followers by scheduling posts in batch every Sunday. Built Postkit to make that process 10x easier for everyone.</div>
        </div>
      </div>

      <div style={s.cta}>
        <div style={s.ctaTitle}>Want in early?</div>
        <div style={s.ctaSub}>Join the waitlist and be the first to know when spots open.</div>
        {joined ? (
          <div style={{ color: "#10B981", fontWeight: 700 }}><Check size={16} style={{ display: "inline", marginRight: 6 }} />You're on the list!</div>
        ) : (
          <form onSubmit={e => { e.preventDefault(); if (email) { setJoined(true); setEmail(""); } }} style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            <input type="email" required placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)}
              style={{ padding: "11px 18px", borderRadius: 10, border: "1px solid #1C1C2E", background: "#08080F", color: "#EEEEF5", fontSize: 15, outline: "none", fontFamily: "Nunito, sans-serif", minWidth: 220 }} />
            <button type="submit" style={s.ctaBtn}>Join waitlist</button>
          </form>
        )}
      </div>

      <Footer />
    </div>
  );
}
