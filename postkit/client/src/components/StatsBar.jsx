import React from "react";
import { Eye, Users, CalendarClock, BarChart2 } from "lucide-react";

const s = {
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 24 },
  card: { background: "#0F0F1A", border: "1px solid #1C1C2E", borderRadius: 12, padding: "20px 22px" },
  icon: { color: "#7C3AED", marginBottom: 12 },
  value: { fontSize: 28, fontWeight: 800, color: "#EEEEF5", marginBottom: 4 },
  label: { fontSize: 13, color: "#5A5A7A", fontWeight: 600 },
  skeleton: { background: "#1C1C2E", borderRadius: 6, animation: "pulse 1.4s ease-in-out infinite" },
};

function Skeleton({ w, h }) {
  return <div style={{ ...s.skeleton, width: w, height: h }} />;
}

export default function StatsBar({ data, loading }) {
  const stats = [
    { label: "Impressions", value: data?.totalImpressions ?? 0, icon: <Eye size={22} /> },
    { label: "Followers", value: data?.followerCount ?? 0, icon: <Users size={22} /> },
    { label: "Queued", value: data?.queuedCount ?? 0, icon: <CalendarClock size={22} /> },
    { label: "Posts This Week", value: data?.postsThisWeek ?? 0, icon: <BarChart2 size={22} /> },
  ];

  return (
    <>
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.5} }`}</style>
      <div style={s.grid}>
        {stats.map(stat => (
          <div key={stat.label} style={s.card}>
            <div style={s.icon}>{stat.icon}</div>
            {loading ? (
              <>
                <Skeleton w="60%" h={28} />
                <div style={{ marginTop: 6 }}><Skeleton w="40%" h={13} /></div>
              </>
            ) : (
              <>
                <div style={s.value}>{stat.value.toLocaleString()}</div>
                <div style={s.label}>{stat.label}</div>
              </>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
