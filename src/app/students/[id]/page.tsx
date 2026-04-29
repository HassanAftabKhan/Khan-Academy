"use client";

import { notFound } from "next/navigation";
import Topbar from "@/components/Topbar";
import { useApp, getRiskBadge, getFeeBadge } from "@/lib/store";


import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadialBarChart, RadialBar, Cell,
} from "recharts";
import { ArrowLeft, Brain, CalendarCheck, BookOpen, Wallet, TrendingUp } from "lucide-react";
import Link from "next/link";
import { use } from "react";

const ChartTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <div style={{ color: "var(--text-muted)", fontSize: 11 }}>Test #{label}</div>
      <div style={{ color: "white", fontWeight: 700, fontSize: 16 }}>{payload[0].value} pts</div>
    </div>
  );
};

export default function StudentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { students } = useApp();
  const student = students.find(s => s.id === id);
  if (!student) notFound();


  const scoreData = student.scores.map((v, i) => ({ test: i + 1, score: v }));
  const probColor = student.passProb >= 80 ? "#10B981" : student.passProb >= 60 ? "#F59E0B" : "#F43F5E";

  const gaugeData = [
    { value: student.passProb, fill: probColor },
    { value: 100 - student.passProb, fill: "rgba(255,255,255,0.06)" },
  ];

  const attendanceGauge = [
    { value: student.attendance, fill: student.attendance >= 80 ? "#10B981" : "#F59E0B" },
    { value: 100 - student.attendance, fill: "rgba(255,255,255,0.06)" },
  ];

  return (
    <>
      <Topbar title={student.name} subtitle={`${student.batch} · ${student.grade}`} />
      <main className="page-body">

        {/* Back */}
        <Link href="/students" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--text-muted)", fontSize: 13, marginBottom: 20, textDecoration: "none" }}>
          <ArrowLeft size={15} /> Back to Students
        </Link>

        {/* Profile Header */}
        <div className="card animate-fade-up" style={{ opacity: 0, marginBottom: 20, display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{
            width: 72, height: 72, borderRadius: 20, flexShrink: 0,
            background: "linear-gradient(135deg, #7C3AED, #06B6D4)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "Outfit, sans-serif", fontWeight: 800, fontSize: 26, color: "white",
            boxShadow: "0 8px 30px rgba(124,58,237,0.4)",
          }}>{student.avatar}</div>

          <div style={{ flex: 1 }}>
            <h1 style={{ fontFamily: "Outfit, sans-serif", fontSize: 26, fontWeight: 800, color: "white", letterSpacing: "-0.02em" }}>
              {student.name}
            </h1>
            <div style={{ display: "flex", gap: 12, marginTop: 8, flexWrap: "wrap" }}>
              <span style={{ fontSize: 13, color: "var(--text-muted)" }}>ID: {student.id}</span>
              <span style={{ fontSize: 13, color: "var(--text-muted)" }}>·</span>
              <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{student.batch}</span>
              <span style={{ fontSize: 13, color: "var(--text-muted)" }}>·</span>
              <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{student.grade}</span>
              <span className={`badge ${getRiskBadge(student.risk)}`}>{student.risk === "none" ? "Safe" : student.risk} risk</span>
              <span className={`badge ${getFeeBadge(student.fee)}`}>{student.fee}</span>
            </div>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn btn-secondary">Message Parent</button>
            <button className="btn btn-primary"><Brain size={14} /> AI Analysis</button>
          </div>
        </div>

        {/* Core Stats Row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 20 }}>
          {[
            { label: "Attendance",   value: `${student.attendance}%`, color: student.attendance >= 80 ? "#10B981" : "#F59E0B", icon: CalendarCheck },
            { label: "Tests Taken",  value: student.scores.length,     color: "#06B6D4",  icon: BookOpen },
            { label: "Avg Score",    value: `${Math.round(student.scores.reduce((a,b) => a+b, 0) / student.scores.length)}%`, color: "#7C3AED", icon: TrendingUp },
            { label: "Fee Status",   value: student.fee,               color: student.fee === "Paid" ? "#10B981" : "#F59E0B", icon: Wallet },
          ].map(stat => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="stat-card animate-fade-up" style={{ opacity: 0 }}>
                <Icon size={18} style={{ color: stat.color, marginBottom: 12 }} />
                <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 28, fontWeight: 800, color: "white" }}>{stat.value}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Charts Row */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 16, marginBottom: 20 }}>
          {/* Score Trend */}
          <div className="card animate-fade-up" style={{ opacity: 0 }}>
            <div className="section-header">
              <div className="section-title">Test Score Progression</div>
            </div>
            <div style={{ height: 220 }}>
              <ResponsiveContainer>
                <LineChart data={scoreData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%"   stopColor="#7C3AED" />
                      <stop offset="100%" stopColor="#06B6D4" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="test" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} label={{ value: "Test #", fill: "rgba(255,255,255,0.25)", fontSize: 11, position: "insideBottomRight", offset: -5 }} />
                  <YAxis domain={[0, 100]} tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Line type="monotone" dataKey="score" stroke="url(#scoreGrad)" strokeWidth={3} dot={{ fill: "#7C3AED", strokeWidth: 2, r: 5, stroke: "rgba(124,58,237,0.4)" }} activeDot={{ r: 7, fill: "#06B6D4" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pass Probability Gauge */}
          <div className="card animate-fade-up" style={{ opacity: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div className="section-title" style={{ marginBottom: 16, alignSelf: "flex-start" }}>Pass Probability</div>
            <div style={{ position: "relative", width: 150, height: 150 }}>
              <ResponsiveContainer>
                <RadialBarChart innerRadius="65%" outerRadius="100%" data={gaugeData} startAngle={90} endAngle={-270}>
                  <RadialBar dataKey="value" cornerRadius={6}>
                    {gaugeData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                  </RadialBar>
                </RadialBarChart>
              </ResponsiveContainer>
              <div style={{
                position: "absolute", inset: 0, display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
              }}>
                <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 32, fontWeight: 800, color: probColor }}>
                  {student.passProb}%
                </div>
                <div style={{ fontSize: 10, color: "var(--text-muted)" }}>probability</div>
              </div>
            </div>
            <div style={{
              marginTop: 14, padding: "8px 14px", borderRadius: 8,
              background: `${probColor}15`, border: `1px solid ${probColor}30`,
              fontSize: 12, color: probColor, fontWeight: 600, textAlign: "center",
            }}>
              {student.passProb >= 80 ? "✓ Likely to Pass" : student.passProb >= 60 ? "⚠ Needs Improvement" : "✗ Intervention Required"}
            </div>
          </div>

          {/* Attendance Gauge */}
          <div className="card animate-fade-up" style={{ opacity: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div className="section-title" style={{ marginBottom: 16, alignSelf: "flex-start" }}>Attendance Rate</div>
            <div style={{ position: "relative", width: 150, height: 150 }}>
              <ResponsiveContainer>
                <RadialBarChart innerRadius="65%" outerRadius="100%" data={attendanceGauge} startAngle={90} endAngle={-270}>
                  <RadialBar dataKey="value" cornerRadius={6}>
                    {attendanceGauge.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                  </RadialBar>
                </RadialBarChart>
              </ResponsiveContainer>
              <div style={{
                position: "absolute", inset: 0, display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
              }}>
                <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 32, fontWeight: 800, color: student.attendance >= 80 ? "#10B981" : "#F59E0B" }}>
                  {student.attendance}%
                </div>
                <div style={{ fontSize: 10, color: "var(--text-muted)" }}>attended</div>
              </div>
            </div>
            <div style={{ marginTop: 14, fontSize: 12, color: "var(--text-muted)", textAlign: "center" }}>
              Min Required: <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>75%</span>
            </div>
          </div>
        </div>

        {/* AI Recommendation */}
        <div className="card animate-fade-up" style={{ opacity: 0, background: "rgba(124,58,237,0.06)", border: "1px solid rgba(124,58,237,0.2)" }}>
          <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12, flexShrink: 0,
              background: "linear-gradient(135deg, #7C3AED, #06B6D4)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Brain size={20} style={{ color: "white" }} />
            </div>
            <div>
              <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 16, fontWeight: 700, color: "white", marginBottom: 6 }}>
                AI Academic Analysis — {student.name}
              </div>
              <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.7, maxWidth: 700 }}>
                {student.passProb >= 85
                  ? `${student.name} is performing excellently with a consistent upward trend in test scores. Current trajectory suggests a high probability of achieving distinction. Recommend maintaining study consistency and focusing on high-yield chapters for final board exams.`
                  : student.passProb >= 65
                  ? `${student.name} shows moderate performance with room for improvement. The score trend indicates some inconsistency. Key recommendation: focus on weak subjects identified in recent tests. Consider weekly 1-on-1 sessions with the subject teacher. Parent involvement advised.`
                  : `${student.name} is at serious academic risk. Attendance below threshold (${student.attendance}%) is directly impacting performance. Immediate intervention required: schedule parent-teacher meeting, initiate remedial program, and consider moving to intensive batch. Current pass probability is critically low.`
                }
              </p>
            </div>
          </div>
        </div>

      </main>
    </>
  );
}
