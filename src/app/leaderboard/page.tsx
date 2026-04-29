"use client";

import Topbar from "@/components/Topbar";
import { teachers } from "@/lib/data";
import { Award, Star, Trophy, Crown, Medal } from "lucide-react";

const rankIcons = [Crown, Trophy, Medal, Award, Award, Award];
const rankColors = ["#D4A853", "#C0C0C0", "#CD7F32", "#7C3AED", "#06B6D4", "#10B981"];
const rankLabels = ["Champion", "Runner-Up", "3rd Place", "4th", "5th", "6th"];

function StarRating({ rating }: { rating: number }) {
  return (
    <div style={{ display: "flex", gap: 3 }}>
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={14} fill={i <= Math.round(rating) ? "#D4A853" : "none"} stroke={i <= Math.round(rating) ? "#D4A853" : "rgba(255,255,255,0.2)"} />
      ))}
      <span style={{ fontSize: 13, color: "var(--accent-gold)", marginLeft: 4, fontWeight: 700 }}>{rating}</span>
    </div>
  );
}

export default function LeaderboardPage() {
  const ranked = [...teachers].sort((a, b) => b.rating - a.rating || b.attendance - a.attendance);

  return (
    <>
      <Topbar title="Teacher Leaderboard" subtitle="Performance-based ranking" />
      <main className="page-body">

        <div className="page-header">
          <h1 className="page-title">Teacher Leaderboard</h1>
          <p className="page-subtitle">Ranked by student performance, attendance & ratings</p>
        </div>

        {/* Top 3 Podium */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr 1fr", gap: 16, marginBottom: 32, alignItems: "flex-end" }}>
          {/* 2nd Place */}
          <div className="card animate-fade-up stagger-2" style={{ opacity: 0, textAlign: "center", padding: "24px 16px", borderColor: "rgba(192,192,192,0.2)" }}>
            <div style={{
              width: 64, height: 64, borderRadius: "50%", margin: "0 auto 12px",
              background: "linear-gradient(135deg, #C0C0C0, #E8E8E8)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "Outfit, sans-serif", fontWeight: 800, fontSize: 22, color: "#333",
              boxShadow: "0 6px 24px rgba(192,192,192,0.3)",
            }}>{ranked[1]?.avatar}</div>
            <div style={{ fontSize: 11, color: "#C0C0C0", fontWeight: 700, letterSpacing: "0.1em", marginBottom: 6 }}>2nd PLACE</div>
            <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 17, fontWeight: 700, color: "white" }}>{ranked[1]?.name}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 10 }}>{ranked[1]?.subject}</div>
            <StarRating rating={ranked[1]?.rating || 0} />
            <div style={{ marginTop: 10, fontFamily: "Outfit, sans-serif", fontSize: 24, fontWeight: 800, color: "#C0C0C0" }}>{ranked[1]?.attendance}%</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>attendance</div>
          </div>

          {/* 1st Place */}
          <div className="card animate-fade-up stagger-1" style={{
            opacity: 0, textAlign: "center", padding: "32px 20px",
            borderColor: "rgba(212,168,83,0.4)",
            background: "linear-gradient(180deg, rgba(212,168,83,0.08) 0%, rgba(22,22,42,1) 60%)",
            boxShadow: "0 24px 80px rgba(212,168,83,0.15)",
          }}>
            <Crown size={24} style={{ color: "#D4A853", marginBottom: 10 }} />
            <div style={{
              width: 80, height: 80, borderRadius: "50%", margin: "0 auto 14px",
              background: "linear-gradient(135deg, #D4A853, #F59E0B)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "Outfit, sans-serif", fontWeight: 800, fontSize: 28, color: "white",
              boxShadow: "0 8px 32px rgba(212,168,83,0.5)",
            }}>{ranked[0]?.avatar}</div>
            <div style={{ fontSize: 11, color: "#D4A853", fontWeight: 700, letterSpacing: "0.12em", marginBottom: 8 }}>CHAMPION 🏆</div>
            <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 20, fontWeight: 800, color: "white" }}>{ranked[0]?.name}</div>
            <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 12 }}>{ranked[0]?.subject}</div>
            <StarRating rating={ranked[0]?.rating || 0} />
            <div style={{ marginTop: 12, fontFamily: "Outfit, sans-serif", fontSize: 32, fontWeight: 800, color: "#D4A853" }}>{ranked[0]?.attendance}%</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>attendance rate</div>
          </div>

          {/* 3rd Place */}
          <div className="card animate-fade-up stagger-3" style={{ opacity: 0, textAlign: "center", padding: "20px 16px", borderColor: "rgba(205,127,50,0.2)" }}>
            <div style={{
              width: 60, height: 60, borderRadius: "50%", margin: "0 auto 12px",
              background: "linear-gradient(135deg, #CD7F32, #E8A85C)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "Outfit, sans-serif", fontWeight: 800, fontSize: 20, color: "white",
              boxShadow: "0 6px 24px rgba(205,127,50,0.3)",
            }}>{ranked[2]?.avatar}</div>
            <div style={{ fontSize: 11, color: "#CD7F32", fontWeight: 700, letterSpacing: "0.1em", marginBottom: 6 }}>3rd PLACE</div>
            <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 16, fontWeight: 700, color: "white" }}>{ranked[2]?.name}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 10 }}>{ranked[2]?.subject}</div>
            <StarRating rating={ranked[2]?.rating || 0} />
            <div style={{ marginTop: 10, fontFamily: "Outfit, sans-serif", fontSize: 22, fontWeight: 800, color: "#CD7F32" }}>{ranked[2]?.attendance}%</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>attendance</div>
          </div>
        </div>

        {/* Full Rankings Table */}
        <div className="card animate-fade-up" style={{ opacity: 0, padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border-subtle)" }}>
            <div className="section-title">Full Rankings</div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ paddingLeft: 24, width: 60 }}>Rank</th>
                <th>Teacher</th>
                <th>Subject</th>
                <th>Rating</th>
                <th>Attendance</th>
                <th>Late Arrivals</th>
                <th>Classes/Mo</th>
                <th>Student Avg Score</th>
              </tr>
            </thead>
            <tbody>
              {ranked.map((t, i) => {
                const RankIcon = rankIcons[i] || Award;
                const color = rankColors[i] || "var(--text-muted)";
                return (
                  <tr key={t.id}>
                    <td style={{ paddingLeft: 24 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <RankIcon size={16} style={{ color }} />
                        <span style={{ fontFamily: "Outfit, sans-serif", fontWeight: 800, fontSize: 18, color }}>{i + 1}</span>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{
                          width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                          background: i === 0 ? "linear-gradient(135deg, #D4A853, #F59E0B)" : `${color}20`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontFamily: "Outfit, sans-serif", fontWeight: 800, fontSize: 13,
                          color: i === 0 ? "white" : color,
                          boxShadow: i === 0 ? "0 4px 16px rgba(212,168,83,0.4)" : "none",
                        }}>{t.avatar}</div>
                        <div style={{ fontWeight: 600, color: "white" }}>{t.name}</div>
                      </div>
                    </td>
                    <td>
                      <span style={{
                        background: "rgba(6,182,212,0.1)", color: "var(--accent-cyan)",
                        padding: "3px 9px", borderRadius: 6, fontSize: 12, fontWeight: 600,
                      }}>{t.subject}</span>
                    </td>
                    <td><StarRating rating={t.rating} /></td>
                    <td>
                      <span style={{
                        fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: 16,
                        color: t.attendance >= 95 ? "#10B981" : t.attendance >= 85 ? "var(--accent-cyan)" : "#F59E0B",
                      }}>{t.attendance}%</span>
                    </td>
                    <td>
                      <span className={`badge ${t.late === 0 ? "badge-success" : t.late <= 3 ? "badge-warning" : "badge-danger"}`}>
                        {t.late} late
                      </span>
                    </td>
                    <td style={{ fontWeight: 700 }}>{t.classesThisMonth}</td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div className="progress-track" style={{ width: 60 }}>
                          <div style={{
                            height: "100%", borderRadius: 99,
                            width: `${60 + Math.floor(t.rating * 6)}%`,
                            background: "linear-gradient(90deg, #7C3AED, #06B6D4)",
                          }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 700, color: "white" }}>
                          {60 + Math.floor(t.rating * 6)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

      </main>
    </>
  );
}
