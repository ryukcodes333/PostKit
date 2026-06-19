import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Check, X, ChevronDown, ChevronUp } from "lucide-react";

const s = {
  page: { background: "#08080F", minHeight: "100vh" },
  hero: { textAlign: "center", padding: "72px 24px 48px" },
  label: { color: "#7C3AED", fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 },
  title: { fontSize: "clamp(32px,5vw,52px)", fontWeight: 900, color: "#EEEEF5", marginBottom: 16 },
  sub: { color: "#5A5A7A", fontSize: 17, marginBottom: 36 },
  toggle: { display: "flex", alignItems: "center", gap: 12, justifyContent: "center", marginBottom: 48 },
  toggleBtn: (active) => ({
    padding: "8px 22px", borderRadius: 100, fontWeight: 700, fontSize: 14, cursor: "pointer", border: "none",
    background: active ? "#7C3AED" : "transparent", color: active ? "#fff" : "#5A5A7A", transition: "all 0.2s",
  }),
  badge: { background: "#10B981", color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 100 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24, maxWidth: 960, margin: "0 auto 80px", padding: "0 24px" },
  card: (highlight) => ({
    background: highlight ? "linear-gradient(135deg,#7C3AED22,#6D28D911)" : "#0F0F1A",
    border: `1px solid ${highlight ? "#7C3AED" : "#1C1C2E"}`, borderRadius: 16, padding: 32,
    position: "relative",
  }),
  popularBadge: {
    position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
    background: "#7C3AED", color: "#fff", fontSize: 11, fontWeight: 700, padding: "4px 14px",
    borderRadius: 100, whiteSpace: "nowrap",
  },
  plan: { color: "#5A5A7A", fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 },
  price: { color: "#EEEEF5", fontSize: 42, fontWeight: 900, marginBottom: 4 },
  period: { color: "#5A5A7A", fontSize: 15, fontWeight: 500 },
  desc: { color: "#5A5A7A", fontSize: 14, lineHeight: 1.6, marginBottom: 24, marginTop: 8 },
  featureList: { listStyle: "none", marginBottom: 28 },
  featureItem: { display: "flex", alignItems: "center", gap: 10, marginBottom: 10, fontSize: 14 },
  checkIcon: { color: "#10B981", flexShrink: 0 },
  xIcon: { color: "#5A5A7A", flexShrink: 0 },
  featureText: (has) => ({ color: has ? "#EEEEF5" : "#5A5A7A" }),
  btn: (highlight) => ({
    width: "100%", padding: "13px 0", borderRadius: 10, fontWeight: 700, fontSize: 15, cursor: "pointer", border: "none",
    background: highlight ? "#7C3AED" : "transparent", borderStyle: "solid", borderWidth: 1,
    borderColor: highlight ? "#7C3AED" : "#1C1C2E", color: highlight ? "#fff" : "#EEEEF5",
    transition: "all 0.2s",
  }),
  faqSection: { maxWidth: 720, margin: "0 auto 80px", padding: "0 24px" },
  faqTitle: { fontSize: 28, fontWeight: 800, color: "#EEEEF5", marginBottom: 32, textAlign: "center" },
  faqItem: { background: "#0F0F1A", border: "1px solid #1C1C2E", borderRadius: 12, marginBottom: 10, overflow: "hidden" },
  faqQ: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 20px", cursor: "pointer" },
  faqQText: { color: "#EEEEF5", fontWeight: 600, fontSize: 15 },
  faqA: { color: "#5A5A7A", fontSize: 14, lineHeight: 1.7, padding: "0 20px 18px" },
};

const plans = [
  {
    name: "Free", monthly: 0, yearly: 0, desc: "Perfect for getting started and testing the waters.",
    features: [
      [true, "10 scheduled posts / month"],
      [true, "Basic analytics"],
      [true, "Telegram bot access"],
      [false, "Auto repost"],
      [false, "Engagement alerts"],
      [false, "Best time engine"],
      [false, "Priority support"],
    ],
    cta: "Get started free", highlight: false,
  },
  {
    name: "Pro", monthly: 9, yearly: 86, desc: "For creators serious about building a consistent presence.",
    features: [
      [true, "Unlimited scheduled posts"],
      [true, "Full analytics"],
      [true, "Telegram bot access"],
      [true, "Auto repost"],
      [true, "Engagement alerts"],
      [true, "Best time engine"],
      [false, "Priority support"],
    ],
    cta: "Start Pro", highlight: true, popular: true,
  },
  {
    name: "Business", monthly: 29, yearly: 278, desc: "For brands and teams that need maximum output.",
    features: [
      [true, "Unlimited scheduled posts"],
      [true, "Advanced analytics"],
      [true, "Telegram bot access"],
      [true, "Auto repost"],
      [true, "Engagement alerts"],
      [true, "Best time engine"],
      [true, "Priority support"],
    ],
    cta: "Start Business", highlight: false,
  },
];

const faqs = [
  { q: "Can I cancel anytime?", a: "Yes. You can cancel your subscription at any time from your account settings. You'll retain Pro/Business access until the end of your billing period." },
  { q: "Is there a free trial for Pro?", a: "We don't offer a timed trial, but the Free plan gives you full access to the core scheduling flow so you can test Postkit before committing." },
  { q: "How does the post limit work?", a: "Free accounts can schedule up to 10 posts per calendar month. The counter resets on the 1st of each month. Pro and Business have no limit." },
  { q: "Is my X account safe?", a: "Postkit uses X's official OAuth 2.0 PKCE flow. We never store your X password, and you can revoke access from X's connected apps page at any time." },
  { q: "Do I need a Telegram account?", a: "No — Telegram is optional. You can use Postkit entirely from the web dashboard. The Telegram bot is an extra power-user feature." },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div style={s.page}>
      <Navbar />
      <div style={s.hero}>
        <div style={s.label}>Pricing</div>
        <div style={s.title}>Simple, honest pricing</div>
        <div style={s.sub}>No tricks, no hidden fees. Upgrade, downgrade, or cancel anytime.</div>
        <div style={s.toggle}>
          <button style={s.toggleBtn(!yearly)} onClick={() => setYearly(false)}>Monthly</button>
          <button style={s.toggleBtn(yearly)} onClick={() => setYearly(true)}>
            Yearly <span style={s.badge}>Save 20%</span>
          </button>
        </div>
      </div>

      <div style={s.grid}>
        {plans.map(plan => (
          <div key={plan.name} style={s.card(plan.highlight)}>
            {plan.popular && <div style={s.popularBadge}>Most Popular</div>}
            <div style={s.plan}>{plan.name}</div>
            <div style={s.price}>
              {plan.monthly === 0 ? "$0" : `$${yearly ? plan.yearly : plan.monthly}`}
              <span style={s.period}>{plan.monthly === 0 ? "" : yearly ? "/yr" : "/mo"}</span>
            </div>
            <div style={s.desc}>{plan.desc}</div>
            <ul style={s.featureList}>
              {plan.features.map(([has, text]) => (
                <li key={text} style={s.featureItem}>
                  {has ? <Check size={16} style={s.checkIcon} /> : <X size={16} style={s.xIcon} />}
                  <span style={s.featureText(has)}>{text}</span>
                </li>
              ))}
            </ul>
            <button style={s.btn(plan.highlight)}>{plan.cta}</button>
          </div>
        ))}
      </div>

      <div style={s.faqSection}>
        <div style={s.faqTitle}>Frequently Asked Questions</div>
        {faqs.map((faq, i) => (
          <div key={i} style={s.faqItem}>
            <div style={s.faqQ} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
              <span style={s.faqQText}>{faq.q}</span>
              {openFaq === i ? <ChevronUp size={18} color="#5A5A7A" /> : <ChevronDown size={18} color="#5A5A7A" />}
            </div>
            {openFaq === i && <div style={s.faqA}>{faq.a}</div>}
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
}
