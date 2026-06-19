import React, { useState } from "react";
import { Trash2, Clock, CheckCircle, XCircle } from "lucide-react";

const API = import.meta.env.VITE_API_URL || "";

const TABS = ["queued", "posted", "failed"];

const statusColor = { queued: "#A78BFA", posted: "#10B981", failed: "#EF4444" };
const statusIcon = { queued: <Clock size={14} />, posted: <CheckCircle size={14} />, failed: <XCircle size={14} /> };

const s = {
  card: { background: "#0F0F1A", border: "1px solid #1C1C2E", borderRadius: 12, padding: 24 },
  tabs: { display: "flex", gap: 4, marginBottom: 20 },
  tab: (active) => ({
    padding: "8px 18px", borderRadius: 8, fontWeight: 700, fontSize: 14, cursor: "pointer", border: "none",
    background: active ? "#7C3AED" : "transparent", color: active ? "#fff" : "#5A5A7A", transition: "all 0.2s",
  }),
  item: {
    background: "#08080F", border: "1px solid #1C1C2E", borderRadius: 10, padding: "14px 16px",
    marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12,
  },
  content: { color: "#EEEEF5", fontSize: 14, fontWeight: 500, lineHeight: 1.5, flex: 1, wordBreak: "break-word" },
  meta: { display: "flex", alignItems: "center", gap: 8, marginTop: 6 },
  status: (s2) => ({
    display: "flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 700,
    color: statusColor[s2], background: statusColor[s2] + "20", padding: "2px 8px", borderRadius: 20,
  }),
  date: { color: "#5A5A7A", fontSize: 12 },
  deleteBtn: {
    color: "#5A5A7A", background: "transparent", border: "none", cursor: "pointer",
    padding: 6, borderRadius: 6, flexShrink: 0, transition: "color 0.2s",
  },
  empty: { textAlign: "center", color: "#5A5A7A", padding: "32px 0", fontSize: 14 },
  pagination: { display: "flex", gap: 8, justifyContent: "center", marginTop: 16 },
  pageBtn: (active) => ({
    padding: "6px 14px", borderRadius: 8, fontWeight: 700, fontSize: 13, cursor: "pointer",
    border: "1px solid #1C1C2E", background: active ? "#7C3AED" : "transparent",
    color: active ? "#fff" : "#5A5A7A",
  }),
};

export default function PostQueue({ posts, onDeleted }) {
  const [activeTab, setActiveTab] = useState("queued");
  const [page, setPage] = useState(1);
  const PER_PAGE = 5;

  const filtered = (posts || []).filter(p => p.status === activeTab);
  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  async function deletePost(id) {
    const token = localStorage.getItem("postkit_token");
    await fetch(`${API}/posts/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (onDeleted) onDeleted();
  }

  return (
    <div style={s.card}>
      <div style={s.tabs}>
        {TABS.map(tab => (
          <button key={tab} style={s.tab(activeTab === tab)} onClick={() => { setActiveTab(tab); setPage(1); }}>
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>
      {paged.length === 0 ? (
        <div style={s.empty}>No {activeTab} posts</div>
      ) : paged.map(post => (
        <div key={post._id} style={s.item}>
          <div style={{ flex: 1 }}>
            <div style={s.content}>{post.content}</div>
            <div style={s.meta}>
              <span style={s.status(post.status)}>
                {statusIcon[post.status]} {post.status}
              </span>
              <span style={s.date}>{new Date(post.scheduledAt).toLocaleString()}</span>
            </div>
          </div>
          {post.status === "queued" && (
            <button style={s.deleteBtn} onClick={() => deletePost(post._id)}
              onMouseEnter={e => e.currentTarget.style.color="#EF4444"}
              onMouseLeave={e => e.currentTarget.style.color="#5A5A7A"}>
              <Trash2 size={16} />
            </button>
          )}
        </div>
      ))}
      {totalPages > 1 && (
        <div style={s.pagination}>
          {Array.from({ length: totalPages }, (_, i) => (
            <button key={i} style={s.pageBtn(page === i + 1)} onClick={() => setPage(i + 1)}>{i + 1}</button>
          ))}
        </div>
      )}
    </div>
  );
}
