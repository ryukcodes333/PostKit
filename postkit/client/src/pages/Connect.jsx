import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Twitter, CheckCircle, Loader } from "lucide-react";

const API = import.meta.env.VITE_API_URL || "";

const s = {
  page: { background: "#08080F", minHeight: "100vh" },
  center: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "80px 24px", minHeight: "60vh" },
  card: { background: "#0F0F1A", border: "1px solid #1C1C2E", borderRadius: 16, padding: "48px 40px", maxWidth: 440, width: "100%", textAlign: "center" },
  logo: { fontSize: 22, fontWeight: 800, color: "#EEEEF5", marginBottom: 24 },
  title: { fontSize: 22, fontWeight: 800, color: "#EEEEF5", marginBottom: 10 },
  sub: { color: "#5A5A7A", fontSize: 15, lineHeight: 1.7, marginBottom: 32 },
  btn: {
    display: "inline-flex", alignItems: "center", gap: 10, background: "#1DA1F2",
    color: "#fff", fontWeight: 700, fontSize: 16, padding: "14px 28px", borderRadius: 10,
    border: "none", cursor: "pointer", transition: "opacity 0.2s", textDecoration: "none",
  },
  successIcon: { color: "#10B981", marginBottom: 16 },
  successTitle: { fontSize: 22, fontWeight: 800, color: "#EEEEF5", marginBottom: 10 },
  successSub: { color: "#5A5A7A", fontSize: 15, lineHeight: 1.7, marginBottom: 24 },
  dashBtn: {
    display: "inline-flex", alignItems: "center", gap: 8, background: "#7C3AED",
    color: "#fff", fontWeight: 700, fontSize: 15, padding: "12px 24px", borderRadius: 10, textDecoration: "none",
  },
};

export default function Connect() {
  const [params] = useSearchParams();
  const tid = params.get("tid");
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    const urlToken = params.get("token");
    if (urlToken) {
      localStorage.setItem("postkit_token", urlToken);
      setStatus("success");
    }
  }, [params]);

  const connectUrl = `${API}/auth/x${tid ? `?tid=${encodeURIComponent(tid)}` : ""}`;

  return (
    <div style={s.page}>
      <Navbar />
      <div style={s.center}>
        <div style={s.card}>
          <div style={s.logo}>Post<span style={{ color: "#A78BFA" }}>kit</span></div>

          {status === "success" ? (
            <>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
                <CheckCircle size={48} style={s.successIcon} />
              </div>
              <div style={s.successTitle}>You're connected!</div>
              <div style={s.successSub}>
                Your X account is now linked to Postkit.
                {tid && " Your Telegram account is connected too."} Head to your dashboard to start scheduling.
              </div>
              <a href="/dashboard" style={s.dashBtn}>Go to Dashboard</a>
            </>
          ) : (
            <>
              <div style={s.title}>Connect your X account</div>
              <div style={s.sub}>
                Postkit uses X's secure OAuth 2.0 to connect. We'll never see your password.
                {tid && (
                  <span style={{ display: "block", marginTop: 10, color: "#A78BFA", fontWeight: 600 }}>
                    Telegram ID: {tid} will be linked to your account.
                  </span>
                )}
              </div>
              <a href={connectUrl} style={s.btn}
                onMouseEnter={e => e.currentTarget.style.opacity="0.85"}
                onMouseLeave={e => e.currentTarget.style.opacity="1"}>
                <Twitter size={20} />
                Connect with X
              </a>
            </>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
