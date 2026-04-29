"use client";

import Topbar from "@/components/Topbar";
import { useApp } from "@/lib/store";
import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, Radar, RadialBarChart, RadialBar, Cell,
} from "recharts";
import { Brain, AlertTriangle, CheckCircle, TrendingUp, Zap } from "lucide-react";

const riskColors: Record<string, string> = {
  none: "#10B981", low: "#06B6D4", medium: "#F59E0B", high: "#F43F5E", critical: "#FF1744",
};

const ScatterTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload;
  return (
    <div className="custom-tooltip">
      <div style={{ fontWeight: 700, color: "white", marginBottom: 4 }}>{d?.name}</div>
      <div style={{ color: "var(--text-muted)", fontSize: 11 }}>Attendance: {d?.attendance}%</div>
      <div style={{ color: "var(--text-muted)", fontSize: 11 }}>Pass Prob: {d?.probability}%</div>
    </div>
  );
};

const radarData = [
  { subject: "Physics",   A: 78, B: 55 },
  { subject: "Chemistry", A: 85, B: 60 },
  { subject: "Biology",   A: 90, B: 72 },
  { subject: "Maths",     A: 70, B: 48 },
  { subject: "English",   A: 88, B: 65 },
];

export default function AIPage() {
  const { students } = useApp();
  const passPredictionData = students.map(s => ({
    name: s.name.split(" ")[0],
    probability: s.passProb,
    attendance: s.attendance,
    risk: s.risk,
  }));
  const critical = students.filter(s => s.risk === "critical" || s.risk === "high");
  const safe     = students.filter(s => s.risk === "none" || s.risk === "low");

  return (
    <>
      <Topbar title="AI Predictions" subtitle="Machine learning powered academic intelligence" />
      <main className="page-body">

        <div className="page-header">
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 6 }}>
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              width: 48, height: 48, borderRadius: 14,
              background: "linear-gradient(135deg, #7C3AED, #06B6D4)",
              boxShadow: "0 8px 24px rgba(124,58,237,0.4)",
            }}>
              <Brain size={24} style={{ color: "white" }} />
            </div>
            <div>
              <h1 className="page-title">AI Pass Prediction Engine</h1>
              <p className="page-subtitle">Powered by attendance & performance data analytics</p>
            </div>
          </div>
        </div>

        {/* Model Overview Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 24 }}>
          {[
            { label: "Students Analyzed",  value: students.length, icon: Brain,         color: "#7C3AED" },
            { label: "Safe (Pass Likely)", value: safe.length,     icon: CheckCircle,   color: "#10B981" },
            { label: "Intervention Needed",value: critical.length, icon: AlertTriangle, color: "#F43F5E" },
            { label: "Model Accuracy",     value: "91.4%",         icon: Zap,           color: "#D4A853" },
          ].map(stat => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="stat-card animate-fade-up" style={{ opacity: 0 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 12, marginBottom: 14,
                  background: `${stat.color}18`, display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Icon size={18} style={{ color: stat.color }} />
                </div>
                <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 30, fontWeight: 800, color: stat.color }}>{stat.value}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Charts Row */}
        <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 16, marginBottom: 20 }}>
          {/* Scatter: Attendance vs Pass Probability */}
          <div className="card animate-fade-up stagger-1" style={{ opacity: 0 }}>
            <div className="section-header">
              <div className="section-title">Attendance vs Pass Probability</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Each dot = one student</div>
            </div>
            <div style={{ height: 280 }}>
              <ResponsiveContainer>
                <ScatterChart margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis type="number" dataKey="attendance" name="Attendance" domain={[40, 100]} tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} label={{ value: "Attendance %", fill: "rgba(255,255,255,0.25)", fontSize: 11, position: "insideBottom", offset: -2 }} />
                  <YAxis type="number" dataKey="probability" name="Pass Prob" domain={[0, 100]} tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} label={{ value: "Pass Prob %", fill: "rgba(255,255,255,0.25)", fontSize: 11, angle: -90, position: "insideLeft" }} />
                  <Tooltip content={<ScatterTooltip />} />
                  <Scatter data={passPredictionData} name="Students">
                    {passPredictionData.map((entry, index) => (
                      <Cell key={index} fill={riskColors[entry.risk] || "#7C3AED"} fillOpacity={0.8} />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: "flex", gap: 16, marginTop: 12, flexWrap: "wrap" }}>
              {Object.entries(riskColors).map(([risk, color]) => (
                <div key={risk} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "var(--text-muted)" }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: color }} />
                  {risk.charAt(0).toUpperCase() + risk.slice(1)} Risk
                </div>
              ))}
            </div>
          </div>

          {/* Radar Chart */}
          <div className="card animate-fade-up stagger-2" style={{ opacity: 0 }}>
            <div className="section-header">
              <div className="section-title">Subject Strength Radar</div>
              <div style={{ display: "flex", gap: 12, fontSize: 11, color: "var(--text-muted)" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: "#7C3AED" }} />Top Students
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: "#F43F5E" }} />At-Risk
                </span>
              </div>
            </div>
            <div style={{ height: 280 }}>
              <ResponsiveContainer>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.08)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }} />
                  <Radar name="Top Students" dataKey="A" stroke="#7C3AED" fill="#7C3AED" fillOpacity={0.25} strokeWidth={2} />
                  <Radar name="At-Risk"      dataKey="B" stroke="#F43F5E" fill="#F43F5E" fillOpacity={0.15} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Student Risk List */}
        <div className="card animate-fade-up" style={{ opacity: 0 }}>
          <div className="section-header">
            <div className="section-title">AI Risk Assessment — All Students</div>
            <span className="badge badge-purple">AI Ranked</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[...students].sort((a,b) => a.passProb - b.passProb).map(s => {
              const color = riskColors[s.risk] || "#7C3AED";
              return (
                <div key={s.id} style={{
                  display: "flex", alignItems: "center", gap: 14,
                  padding: "14px 16px", borderRadius: "var(--radius-md)",
                  background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)",
                  transition: "all 0.2s ease",
                }}>
                  <div className="avatar">{s.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "white" }}>{s.name}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{s.batch} · Attendance {s.attendance}%</div>
                  </div>

                  {/* Pass Prob Bar */}
                  <div style={{ width: 200 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Pass Probability</span>
                      <span style={{ fontSize: 12, fontWeight: 700, color }}>{s.passProb}%</span>
                    </div>
                    <div className="progress-track">
                      <div style={{
                        height: "100%", borderRadius: 99, width: `${s.passProb}%`,
                        background: color, transition: "width 1s ease",
                        boxShadow: `0 0 8px ${color}60`,
                      }} />
                    </div>
                  </div>

                  {/* Risk Badge */}
                  <div style={{
                    padding: "5px 12px", borderRadius: 99,
                    background: `${color}15`, border: `1px solid ${color}30`,
                    color, fontSize: 11, fontWeight: 700, minWidth: 90, textAlign: "center",
                  }}>
                    {s.risk === "none" ? "✓ Safe" : s.risk === "low" ? "⚡ Low" : s.risk === "medium" ? "⚠ Medium" : s.risk === "high" ? "✗ High" : "🚨 Critical"}
                  </div>

                  {/* AI Message */}
                  <div style={{
                    fontSize: 11, color: "var(--text-muted)", maxWidth: 200, lineHeight: 1.4,
                  }}>
                    {s.passProb >= 85 ? "Maintain consistency. On track for distinction." :
                     s.passProb >= 65 ? "Focus on weak subjects. Improvement possible." :
                     s.passProb >= 45 ? "Requires teacher intervention and extra sessions." :
                     "URGENT: Parent meeting + remedial program recommended."}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </main>
    </>
  );
}
