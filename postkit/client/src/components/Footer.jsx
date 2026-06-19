import React from "react";
import { Link } from "react-router-dom";
import { Twitter } from "lucide-react";

const s = {
  footer: { background: "#0F0F1A", borderTop: "1px solid #1C1C2E", padding: "48px 24px 32px" },
  inner: { maxWidth: 1200, margin: "0 auto" },
  top: { display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 32, marginBottom: 40 },
  logo: { fontSize: 20, fontWeight: 800, color: "#EEEEF5", marginBottom: 8 },
  tagline: { color: "#5A5A7A", fontSize: 14, maxWidth: 240, lineHeight: 1.6 },
  linkGroup: { display: "flex", flexDirection: "column", gap: 12 },
  linkLabel: { color: "#5A5A7A", fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 },
  link: { color: "#5A5A7A", fontSize: 14, fontWeight: 500, transition: "color 0.2s" },
  bottom: { display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #1C1C2E", paddingTop: 24, flexWrap: "wrap", gap: 12 },
  copy: { color: "#5A5A7A", fontSize: 13 },
};

export default function Footer() {
  return (
    <footer style={s.footer}>
      <div style={s.inner}>
        <div style={s.top}>
          <div>
            <div style={s.logo}>Post<span style={{ color: "#A78BFA" }}>kit</span></div>
            <div style={s.tagline}>Schedule smarter. Grow faster. Your X growth tool with a Telegram command center.</div>
          </div>
          <div style={{ display: "flex", gap: 64, flexWrap: "wrap" }}>
            <div style={s.linkGroup}>
              <div style={s.linkLabel}>Product</div>
              <Link to="/#features" style={s.link} onMouseEnter={e => e.target.style.color="#EEEEF5"} onMouseLeave={e => e.target.style.color="#5A5A7A"}>Features</Link>
              <Link to="/pricing" style={s.link} onMouseEnter={e => e.target.style.color="#EEEEF5"} onMouseLeave={e => e.target.style.color="#5A5A7A"}>Pricing</Link>
              <Link to="/docs" style={s.link} onMouseEnter={e => e.target.style.color="#EEEEF5"} onMouseLeave={e => e.target.style.color="#5A5A7A"}>Docs</Link>
            </div>
            <div style={s.linkGroup}>
              <div style={s.linkLabel}>Company</div>
              <Link to="/blog" style={s.link} onMouseEnter={e => e.target.style.color="#EEEEF5"} onMouseLeave={e => e.target.style.color="#5A5A7A"}>Blog</Link>
              <Link to="/about" style={s.link} onMouseEnter={e => e.target.style.color="#EEEEF5"} onMouseLeave={e => e.target.style.color="#5A5A7A"}>About</Link>
              <a href="mailto:hello@postkit.io" style={s.link} onMouseEnter={e => e.target.style.color="#EEEEF5"} onMouseLeave={e => e.target.style.color="#5A5A7A"}>Contact</a>
            </div>
          </div>
        </div>
        <div style={s.bottom}>
          <div style={s.copy}>© {new Date().getFullYear()} Postkit. All rights reserved.</div>
          <a href="https://twitter.com/postkitio" target="_blank" rel="noreferrer" style={{ color: "#5A5A7A", display: "flex", alignItems: "center", gap: 6 }}>
            <Twitter size={16} />
            <span style={{ fontSize: 13 }}>@postkitio</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
