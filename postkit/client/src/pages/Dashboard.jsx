import React, { useEffect, useState, useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import StatsBar from "../components/StatsBar";
import PostComposer from "../components/PostComposer";
import PostQueue from "../components/PostQueue";
import AnalyticsCard from "../components/AnalyticsCard";
import { LogOut } from "lucide-react";

const API = import.meta.env.VITE_API_URL || "";

const s = {
  page: { background: "#08080F", minHeight: "100vh" },
  header: { maxWidth: 1280, margin: "0 auto", padding: "24px 24px 0", display: "flex", justifyContent: "space-between", alignItems: "center" },
  welcome: { color: "#5A5A7A", fontSize: 14 },
  username: { color: "#EEEEF5", fontWeight: 700, fontSize: 16 },
  logoutBtn: {
    display: "flex", alignItems: "center", gap: 8, color: "#5A5A7A", background: "transparent",
    border: "1px solid #1C1C2E", borderRadius: 8, padding: "8px 14px", fontSize: 14, fontWeight: 600,
    cursor: "pointer", transition: "color 0.2s",
  },
  main: { maxWidth: 1280, margin: "0 auto", padding: 24 },
  columns: { display: "flex", gap: 24, alignItems: "flex-start", flexWrap: "wrap" },
  left: { flex: "1 1 420px", minWidth: 0 },
  right: { flex: "0 1 380px", minWidth: 300 },
};

export default function Dashboard() {
  const navigate = useNavigate();
  const [urlParams] = useSearchParams();
  const [analytics, setAnalytics] = useState(null);
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState(null);
  const [analyticsLoading, setAnalyticsLoading] = useState(true);
  const [postsLoading, setPostsLoading] = useState(true);

  useEffect(() => {
    const urlToken = urlParams.get("token");
    if (urlToken) {
      localStorage.setItem("postkit_token", urlToken);
      window.history.replaceState({}, "", "/dashboard");
    }
    const token = urlToken || localStorage.getItem("postkit_token");
    if (!token) { navigate("/"); return; }
    fetchAll(token);
  }, []);

  const fetchAll = useCallback(async (token) => {
    token = token || localStorage.getItem("postkit_token");
    setAnalyticsLoading(true);
    setPostsLoading(true);
    try {
      const [analyticsRes, postsRes, userRes] = await Promise.all([
        fetch(`${API}/analytics`, { headers: { Authorization: `Bearer ${token}` } }),
        fetch(`${API}/posts?limit=50`, { headers: { Authorization: `Bearer ${token}` } }),
        fetch(`${API}/auth/me`, { headers: { Authorization: `Bearer ${token}` } }),
      ]);
      if (!analyticsRes.ok || !postsRes.ok) { navigate("/"); return; }
      const [analyticsData, postsData, userData] = await Promise.all([
        analyticsRes.json(), postsRes.json(), userRes.ok ? userRes.json() : null,
      ]);
      setAnalytics(analyticsData);
      setPosts(postsData.posts || []);
      setUser(userData);
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyticsLoading(false);
      setPostsLoading(false);
    }
  }, [navigate]);

  function handleLogout() {
    localStorage.removeItem("postkit_token");
    navigate("/");
  }

  return (
    <div style={s.page}>
      <Navbar />
      <div style={s.header}>
        <div>
          <div style={s.welcome}>Welcome back</div>
          <div style={s.username}>@{user?.xUsername || "..."}</div>
        </div>
        <button style={s.logoutBtn} onClick={handleLogout}
          onMouseEnter={e => e.currentTarget.style.color="#EF4444"}
          onMouseLeave={e => e.currentTarget.style.color="#5A5A7A"}>
          <LogOut size={15} /> Log out
        </button>
      </div>
      <div style={s.main}>
        <StatsBar data={analytics} loading={analyticsLoading} />
        <div style={s.columns}>
          <div style={s.left}>
            <PostComposer onScheduled={fetchAll} />
            <PostQueue posts={posts} onDeleted={fetchAll} />
          </div>
          <div style={s.right}>
            <AnalyticsCard analytics={analytics} loading={analyticsLoading} />
          </div>
        </div>
      </div>
    </div>
  );
}
