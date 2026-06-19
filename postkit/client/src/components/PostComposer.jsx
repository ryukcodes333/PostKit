import React, { useState } from "react";
import { Send, AlertCircle, CheckCircle } from "lucide-react";

const API = import.meta.env.VITE_API_URL || "";

const s = {
  card: { background: "#0F0F1A", border: "1px solid #1C1C2E", borderRadius: 12, padding: 24, marginBottom: 24 },
  title: { fontSize: 17, fontWeight: 700, color: "#EEEEF5", marginBottom: 18 },
  textarea: {
    width: "100%", minHeight: 120, background: "#08080F", border: "1px solid #1C1C2E",
    borderRadius: 8, color: "#EEEEF5", padding: 14, fontSize: 15, resize: "vertical", outline: "none",
    fontFamily: "Nunito, sans-serif", lineHeight: 1.6,
  },
  meta: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8, marginBottom: 16 },
  counter: (over) => ({ fontSize: 13, color: over ? "#EF4444" : "#5A5A7A", fontWeight: 600 }),
  dateRow: { display: "flex", gap: 12, alignItems: "center", marginBottom: 16, flexWrap: "wrap" },
  dateLabel: { color: "#5A5A7A", fontSize: 14, fontWeight: 600, minWidth: 100 },
  dateInput: {
    background: "#08080F", border: "1px solid #1C1C2E", borderRadius: 8,
    color: "#EEEEF5", padding: "8px 12px", fontSize: 14, outline: "none", fontFamily: "Nunito, sans-serif",
  },
  btn: (disabled) => ({
    background: disabled ? "#2A2A3E" : "#7C3AED", color: disabled ? "#5A5A7A" : "#fff",
    fontWeight: 700, fontSize: 15, padding: "10px 22px", borderRadius: 8,
    cursor: disabled ? "not-allowed" : "pointer", display: "flex", alignItems: "center", gap: 8,
    transition: "background 0.2s", border: "none",
  }),
  toast: (type) => ({
    display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", borderRadius: 8, marginTop: 12,
    background: type === "success" ? "rgba(16,185,129,0.12)" : "rgba(239,68,68,0.12)",
    border: `1px solid ${type === "success" ? "#10B981" : "#EF4444"}`,
    color: type === "success" ? "#10B981" : "#EF4444", fontSize: 14, fontWeight: 600,
  }),
};

export default function PostComposer({ onScheduled }) {
  const [content, setContent] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const charCount = content.length;
  const over = charCount > 280;

  const minDatetime = new Date(Date.now() + 60000).toISOString().slice(0, 16);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!content.trim() || !scheduledAt || over) return;
    setLoading(true);
    setToast(null);
    try {
      const token = localStorage.getItem("postkit_token");
      const res = await fetch(`${API}/posts/schedule`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ content, scheduledAt: new Date(scheduledAt).toISOString() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to schedule");
      setContent("");
      setScheduledAt("");
      setToast({ type: "success", msg: "Post scheduled!" });
      if (onScheduled) onScheduled();
      setTimeout(() => setToast(null), 4000);
    } catch (err) {
      setToast({ type: "error", msg: err.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={s.card}>
      <div style={s.title}>Compose Post</div>
      <form onSubmit={handleSubmit}>
        <textarea
          style={s.textarea}
          placeholder="What's on your mind? (max 280 chars)"
          value={content}
          onChange={e => setContent(e.target.value)}
          maxLength={400}
        />
        <div style={s.meta}>
          <span />
          <span style={s.counter(over)}>{charCount}/280</span>
        </div>
        <div style={s.dateRow}>
          <label style={s.dateLabel}>Schedule for</label>
          <input
            type="datetime-local"
            style={s.dateInput}
            value={scheduledAt}
            min={minDatetime}
            onChange={e => setScheduledAt(e.target.value)}
            required
          />
        </div>
        <button type="submit" style={s.btn(loading || over || !content.trim() || !scheduledAt)} disabled={loading || over || !content.trim() || !scheduledAt}>
          <Send size={16} />
          {loading ? "Scheduling..." : "Schedule Post"}
        </button>
      </form>
      {toast && (
        <div style={s.toast(toast.type)}>
          {toast.type === "success" ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
          {toast.msg}
        </div>
      )}
    </div>
  );
}
