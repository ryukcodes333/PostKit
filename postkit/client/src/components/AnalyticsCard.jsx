import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { TrendingUp, Eye } from "lucide-react";

const s = {
  card: { background: "#0F0F1A", border: "1px solid #1C1C2E", borderRadius: 12, padding: 24 },
  title: { fontSize: 17, fontWeight: 700, color: "#EEEEF5", marginBottom: 18 },
  chartWrap: { width: "100%", height: 220, marginBottom: 24 },
  topPost: { background: "#08080F", border: "1px solid #1C1C2E", borderRadius: 10, padding: 16 },
  topLabel: { fontSize: 12, color: "#5A5A7A", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 },
  topContent: { color: "#EEEEF5", fontSize: 14, lineHeight: 1.6, marginBottom: 10 },
  topMeta: { display: "flex", gap: 16, fontSize: 13, color: "#5A5A7A" },
  metaItem: { display: "flex", alignItems: "center", gap: 4 },
  empty: { color: "#5A5A7A", fontSize: 14, textAlign: "center", padding: "16px 0" },
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#1C1C2E", border: "1px solid #2A2A3E", borderRadius: 8, padding: "8px 14px" }}>
      <div style={{ color: "#5A5A7A", fontSize: 12, marginBottom: 4 }}>{label}</div>
      <div style={{ color: "#A78BFA", fontWeight: 700, fontSize: 14 }}>{payload[0].value} impressions</div>
    </div>
  );
};

export default function AnalyticsCard({ analytics, loading }) {
  const data = analytics?.dailyImpressions || [];
  const topPost = analytics?.topPost;

  return (
    <div style={s.card}>
      <div style={s.title}>Daily Impressions</div>
      {loading ? (
        <div style={{ ...s.chartWrap, background: "#1C1C2E", borderRadius: 8 }} />
      ) : (
        <div style={s.chartWrap}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1C1C2E" />
              <XAxis dataKey="date" tick={{ fill: "#5A5A7A", fontSize: 11 }}
                tickFormatter={d => d.slice(5)} />
              <YAxis tick={{ fill: "#5A5A7A", fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="impressions" fill="#7C3AED" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      <div style={s.topPost}>
        <div style={s.topLabel}>Top Performing Post</div>
        {topPost ? (
          <>
            <div style={s.topContent}>{topPost.content}</div>
            <div style={s.topMeta}>
              <span style={s.metaItem}><Eye size={13} /> {topPost.impressions} impressions</span>
              <span style={s.metaItem}><TrendingUp size={13} /> {topPost.likes} likes</span>
            </div>
          </>
        ) : (
          <div style={s.empty}>No posts yet — schedule your first post!</div>
        )}
      </div>
    </div>
  );
}
