import React, { useState, useEffect } from "react";
import { Users, BarChart2, FileText, Settings, LogOut, Plus, Trash2, Edit2, Eye, EyeOff } from "lucide-react";

const API = import.meta.env.VITE_API_URL || "";

const s = {
  page: { background: "#08080F", minHeight: "100vh", display: "flex" },
  sidebar: { width: 220, background: "#0F0F1A", borderRight: "1px solid #1C1C2E", minHeight: "100vh", padding: "24px 0", flexShrink: 0 },
  sidebarLogo: { fontSize: 18, fontWeight: 800, color: "#EEEEF5", padding: "0 20px", marginBottom: 28 },
  sideItem: (active) => ({
    display: "flex", alignItems: "center", gap: 10, padding: "11px 20px", cursor: "pointer",
    background: active ? "rgba(124,58,237,0.15)" : "transparent", color: active ? "#A78BFA" : "#5A5A7A",
    fontWeight: 600, fontSize: 14, transition: "all 0.15s", border: "none", width: "100%", textAlign: "left",
  }),
  main: { flex: 1, padding: 32, overflow: "auto" },
  pageTitle: { fontSize: 24, fontWeight: 800, color: "#EEEEF5", marginBottom: 24 },
  card: { background: "#0F0F1A", border: "1px solid #1C1C2E", borderRadius: 12, padding: 24, marginBottom: 20 },
  statGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 16, marginBottom: 20 },
  statCard: { background: "#0F0F1A", border: "1px solid #1C1C2E", borderRadius: 10, padding: 20 },
  statVal: { color: "#A78BFA", fontSize: 28, fontWeight: 900, marginBottom: 4 },
  statLabel: { color: "#5A5A7A", fontSize: 13, fontWeight: 600 },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { color: "#5A5A7A", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, padding: "10px 14px", textAlign: "left", borderBottom: "1px solid #1C1C2E" },
  td: { color: "#EEEEF5", fontSize: 14, padding: "12px 14px", borderBottom: "1px solid #1C1C2E10" },
  badge: (plan) => ({
    display: "inline-block", padding: "2px 10px", borderRadius: 100, fontSize: 12, fontWeight: 700,
    background: plan === "pro" ? "#7C3AED20" : plan === "business" ? "#10B98120" : "#5A5A7A20",
    color: plan === "pro" ? "#A78BFA" : plan === "business" ? "#10B981" : "#5A5A7A",
  }),
  select: { background: "#08080F", border: "1px solid #1C1C2E", borderRadius: 6, color: "#EEEEF5", padding: "4px 8px", fontSize: 13, fontFamily: "Nunito, sans-serif" },
  loginBox: { maxWidth: 400, margin: "100px auto", background: "#0F0F1A", border: "1px solid #1C1C2E", borderRadius: 16, padding: 40, textAlign: "center" },
  loginTitle: { fontSize: 22, fontWeight: 800, color: "#EEEEF5", marginBottom: 24 },
  input: { width: "100%", background: "#08080F", border: "1px solid #1C1C2E", borderRadius: 8, color: "#EEEEF5", padding: "12px 14px", fontSize: 15, outline: "none", fontFamily: "Nunito, sans-serif", marginBottom: 14 },
  loginBtn: { width: "100%", background: "#7C3AED", color: "#fff", fontWeight: 700, fontSize: 15, padding: "13px 0", borderRadius: 10, border: "none", cursor: "pointer" },
  addBtn: { background: "#7C3AED", color: "#fff", fontWeight: 700, fontSize: 14, padding: "9px 18px", borderRadius: 8, border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 },
  topRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  blogCard: { background: "#08080F", border: "1px solid #1C1C2E", borderRadius: 10, padding: 18, marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "flex-start" },
  blogTitle: { color: "#EEEEF5", fontWeight: 700, fontSize: 15 },
  blogMeta: { color: "#5A5A7A", fontSize: 12, marginTop: 4 },
  errorMsg: { color: "#EF4444", fontSize: 14, marginBottom: 12 },
  textarea: { width: "100%", minHeight: 200, background: "#08080F", border: "1px solid #1C1C2E", borderRadius: 8, color: "#EEEEF5", padding: 14, fontSize: 14, fontFamily: "Nunito, sans-serif", resize: "vertical", outline: "none", marginBottom: 10 },
};

const navItems = [
  { id: "stats", label: "Dashboard", icon: <BarChart2 size={16} /> },
  { id: "users", label: "Users", icon: <Users size={16} /> },
  { id: "blog", label: "Blog", icon: <FileText size={16} /> },
];

export default function Admin() {
  const [token, setToken] = useState(localStorage.getItem("postkit_admin_token"));
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState("stats");
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [blogPosts, setBlogPosts] = useState([]);
  const [newPost, setNewPost] = useState({ title: "", category: "", content: "", readTime: "", author: "Admin" });
  const [showForm, setShowForm] = useState(false);

  async function login(e) {
    e.preventDefault();
    try {
      const res = await fetch(`${API}/admin/login`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      localStorage.setItem("postkit_admin_token", data.token);
      setToken(data.token);
    } catch (err) { setLoginError(err.message); }
  }

  function authHeaders() { return { Authorization: `Bearer ${token}` }; }

  async function loadStats() { const r = await fetch(`${API}/admin/stats`, { headers: authHeaders() }); setStats(await r.json()); }
  async function loadUsers() { const r = await fetch(`${API}/admin/users`, { headers: authHeaders() }); setUsers(await r.json()); }
  async function loadBlog() { const r = await fetch(`${API}/admin/blog`, { headers: authHeaders() }); setBlogPosts(await r.json()); }

  useEffect(() => { if (token) { loadStats(); loadUsers(); loadBlog(); } }, [token]);

  async function changePlan(userId, plan) {
    await fetch(`${API}/admin/users/${userId}/plan`, {
      method: "PUT", headers: { ...authHeaders(), "Content-Type": "application/json" }, body: JSON.stringify({ plan }),
    });
    loadUsers();
  }

  async function createBlogPost() {
    await fetch(`${API}/admin/blog`, {
      method: "POST", headers: { ...authHeaders(), "Content-Type": "application/json" }, body: JSON.stringify(newPost),
    });
    setNewPost({ title: "", category: "", content: "", readTime: "", author: "Admin" });
    setShowForm(false);
    loadBlog();
  }

  async function deleteBlogPost(id) {
    await fetch(`${API}/admin/blog/${id}`, { method: "DELETE", headers: authHeaders() });
    loadBlog();
  }

  async function togglePublish(post) {
    await fetch(`${API}/admin/blog/${post._id}`, {
      method: "PUT", headers: { ...authHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({ published: !post.published }),
    });
    loadBlog();
  }

  function logout() { localStorage.removeItem("postkit_admin_token"); setToken(null); }

  if (!token) {
    return (
      <div style={{ background: "#08080F", minHeight: "100vh" }}>
        <div style={s.loginBox}>
          <div style={s.loginTitle}>Admin Login</div>
          {loginError && <div style={s.errorMsg}>{loginError}</div>}
          <form onSubmit={login}>
            <input type="password" placeholder="Admin password" value={password} onChange={e => setPassword(e.target.value)} style={s.input} required />
            <button type="submit" style={s.loginBtn}>Log In</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div style={s.page}>
      <div style={s.sidebar}>
        <div style={s.sidebarLogo}>Post<span style={{ color: "#A78BFA" }}>kit</span> Admin</div>
        {navItems.map(item => (
          <button key={item.id} style={s.sideItem(activeTab === item.id)} onClick={() => setActiveTab(item.id)}>
            {item.icon} {item.label}
          </button>
        ))}
        <button style={{ ...s.sideItem(false), marginTop: "auto" }} onClick={logout}><LogOut size={16} /> Logout</button>
      </div>

      <div style={s.main}>
        {activeTab === "stats" && stats && (
          <>
            <div style={s.pageTitle}>Dashboard</div>
            <div style={s.statGrid}>
              {[["Total Users", stats.totalUsers], ["Total Posts", stats.totalPosts], ["Posts Today", stats.postsToday], ["Queued", stats.queuedPosts], ["Pro Users", stats.proUsers], ["Est. Revenue", `$${stats.revenueEstimate}/mo`]].map(([label, val]) => (
                <div key={label} style={s.statCard}>
                  <div style={s.statVal}>{val}</div>
                  <div style={s.statLabel}>{label}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === "users" && (
          <>
            <div style={s.pageTitle}>Users</div>
            <div style={s.card}>
              <table style={s.table}>
                <thead>
                  <tr>
                    {["X Username", "Plan", "Posts/Month", "Role", "Joined", "Change Plan"].map(h => (
                      <th key={h} style={s.th}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u._id}>
                      <td style={s.td}>@{u.xUsername || "—"}</td>
                      <td style={s.td}><span style={s.badge(u.plan)}>{u.plan}</span></td>
                      <td style={s.td}>{u.postsThisMonth}</td>
                      <td style={s.td}>{u.role}</td>
                      <td style={s.td}>{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td style={s.td}>
                        <select style={s.select} value={u.plan} onChange={e => changePlan(u._id, e.target.value)}>
                          <option value="free">free</option>
                          <option value="pro">pro</option>
                          <option value="business">business</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === "blog" && (
          <>
            <div style={s.topRow}>
              <div style={s.pageTitle}>Blog Posts</div>
              <button style={s.addBtn} onClick={() => setShowForm(!showForm)}><Plus size={16} /> New Post</button>
            </div>

            {showForm && (
              <div style={s.card}>
                <input placeholder="Title" value={newPost.title} onChange={e => setNewPost({ ...newPost, title: e.target.value })} style={{ ...s.input, marginBottom: 10 }} />
                <input placeholder="Category" value={newPost.category} onChange={e => setNewPost({ ...newPost, category: e.target.value })} style={{ ...s.input, marginBottom: 10 }} />
                <input placeholder="Read time (e.g. 5 min read)" value={newPost.readTime} onChange={e => setNewPost({ ...newPost, readTime: e.target.value })} style={{ ...s.input, marginBottom: 10 }} />
                <textarea placeholder="Content (Markdown)" value={newPost.content} onChange={e => setNewPost({ ...newPost, content: e.target.value })} style={s.textarea} />
                <div style={{ display: "flex", gap: 10 }}>
                  <button style={s.addBtn} onClick={createBlogPost}>Save Post</button>
                  <button style={{ ...s.addBtn, background: "transparent", border: "1px solid #1C1C2E", color: "#5A5A7A" }} onClick={() => setShowForm(false)}>Cancel</button>
                </div>
              </div>
            )}

            {blogPosts.map(post => (
              <div key={post._id} style={s.blogCard}>
                <div>
                  <div style={s.blogTitle}>{post.title}</div>
                  <div style={s.blogMeta}>{post.category} · {post.readTime} · {post.published ? "Published" : "Draft"}</div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button style={{ background: "transparent", border: "none", cursor: "pointer", color: "#5A5A7A" }} onClick={() => togglePublish(post)}>
                    {post.published ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                  <button style={{ background: "transparent", border: "none", cursor: "pointer", color: "#EF4444" }} onClick={() => deleteBlogPost(post._id)}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
