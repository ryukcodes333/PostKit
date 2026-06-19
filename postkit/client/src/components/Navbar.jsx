import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const s = {
  nav: {
    position: "sticky", top: 0, zIndex: 100,
    background: "rgba(8,8,15,0.85)", backdropFilter: "blur(12px)",
    borderBottom: "1px solid #1C1C2E",
    padding: "0 24px",
  },
  inner: {
    maxWidth: 1200, margin: "0 auto",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    height: 64,
  },
  logo: { fontSize: 20, fontWeight: 800, color: "#EEEEF5" },
  links: { display: "flex", gap: 32, alignItems: "center" },
  link: { color: "#5A5A7A", fontWeight: 600, fontSize: 15, transition: "color 0.2s" },
  right: { display: "flex", gap: 12, alignItems: "center" },
  loginBtn: {
    color: "#5A5A7A", fontWeight: 600, fontSize: 15, padding: "8px 18px",
    borderRadius: 8, transition: "color 0.2s",
  },
  ctaBtn: {
    background: "#7C3AED", color: "#fff", fontWeight: 700, fontSize: 15,
    padding: "8px 20px", borderRadius: 8, transition: "background 0.2s",
  },
  mobile: {
    position: "fixed", top: 64, left: 0, right: 0, bottom: 0,
    background: "#08080F", padding: 24, display: "flex", flexDirection: "column", gap: 16, zIndex: 99,
  },
  mobileLink: { color: "#EEEEF5", fontWeight: 700, fontSize: 18, padding: "12px 0", borderBottom: "1px solid #1C1C2E" },
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location]);

  const token = localStorage.getItem("postkit_token");

  const navLinks = [
    { to: "/#features", label: "Features" },
    { to: "/pricing", label: "Pricing" },
    { to: "/docs", label: "Docs" },
    { to: "/blog", label: "Blog" },
    { to: "/about", label: "About" },
  ];

  return (
    <nav style={s.nav}>
      <div style={s.inner}>
        <Link to="/" style={s.logo}>
          Post<span style={{ color: "#A78BFA" }}>kit</span>
        </Link>

        <div style={{ ...s.links, display: "none" }} className="nav-desktop">
          {navLinks.map(l => (
            <Link key={l.to} to={l.to} style={s.link}
              onMouseEnter={e => e.target.style.color = "#EEEEF5"}
              onMouseLeave={e => e.target.style.color = "#5A5A7A"}>
              {l.label}
            </Link>
          ))}
        </div>

        <div style={s.right}>
          {token ? (
            <Link to="/dashboard" style={s.ctaBtn}>Dashboard</Link>
          ) : (
            <>
              <Link to="/dashboard" style={s.loginBtn}>Log in</Link>
              <Link to="/#waitlist" style={s.ctaBtn}
                onMouseEnter={e => e.target.style.background = "#6D28D9"}
                onMouseLeave={e => e.target.style.background = "#7C3AED"}>
                Get early access
              </Link>
            </>
          )}
          <button style={{ color: "#5A5A7A", display: "flex" }} onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div style={s.mobile}>
          {navLinks.map(l => (
            <Link key={l.to} to={l.to} style={s.mobileLink}>{l.label}</Link>
          ))}
          <Link to="/#waitlist" style={{ ...s.ctaBtn, textAlign: "center", marginTop: 12 }}>
            Get early access
          </Link>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .nav-desktop { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
