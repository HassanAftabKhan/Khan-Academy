"use client";

import Topbar from "@/components/Topbar";
import { useApp } from "@/lib/store";
import {
  revenueData, monthlyAttendance, notifications, batches,
} from "@/lib/data";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, Cell,
} from "recharts";
import {
  Users, GraduationCap, CalendarCheck, Wallet, TrendingUp, BookOpen,
  AlertTriangle, CheckCircle, Brain, ArrowUpRight, Trophy,
} from "lucide-react";

// ─── Custom Tooltip ───────────────────────────
const ChartTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <div style={{ color: "var(--text-muted)", fontSize: 11, marginBottom: 6 }}>{label}</div>
      {payload.map((p: any, i: number) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
          <div style={{ width: 8, height: 8, borderRadius: 2, background: p.color }} />
          <span style={{ color: "var(--text-secondary)" }}>{p.name}:</span>
          <span style={{ color: "white", fontWeight: 600 }}>
            {typeof p.value === "number" && p.value > 1000
              ? `₨ ${(p.value / 1000).toFixed(0)}K`
              : p.value}
          </span>
        </div>
      ))}
    </div>
  );
};

// ─── KPI Card ────────────────────────────────
function KpiCard({
  title, value, unit, icon: Icon, color, trend, badge, delay,
}: {
  title: string; value: string | number; unit?: string;
  icon: any; color: string; trend?: string; badge?: string; delay?: number;
}) {
  return (
    <div
      className="stat-card animate-fade-up"
      style={{ animationDelay: `${delay || 0}s`, opacity: 0 }}
    >
      {/* Icon */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20,
      }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12,
          background: `${color}18`,
          border: `1px solid ${color}30`,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Icon size={20} style={{ color }} />
        </div>
        {trend && (
          <div style={{ display: "flex", alignItems: "center", gap: 4, color: "var(--status-success)", fontSize: 12, fontWeight: 600 }}>
            <ArrowUpRight size={14} />
            {trend}
          </div>
        )}
        {badge && (
          <span className={`badge ${badge}`}>{badge.replace("badge-", "")}</span>
        )}
      </div>

      {/* Value */}
      <div style={{
        fontFamily: "Outfit, sans-serif",
        fontSize: 32, fontWeight: 800, color: "white",
        letterSpacing: "-0.03em", lineHeight: 1,
      }}>
        {value}
        {unit && <span style={{ fontSize: 16, fontWeight: 500, color: "var(--text-muted)", marginLeft: 4 }}>{unit}</span>}
      </div>

      <div style={{ marginTop: 8, fontSize: 13, color: "var(--text-muted)" }}>{title}</div>

      {/* Accent line */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
        background: `linear-gradient(90deg, transparent, ${color}60, transparent)`,
      }} />
    </div>
  );
}

// ─── At-Risk Widget ───────────────────────────
function AtRiskWidget() {
  const { students } = useApp();
  const atRisk = students.filter(s => s.risk === "high" || s.risk === "critical");
  return (
    <div className="card" style={{ height: "100%" }}>
      <div className="section-header">
        <div className="section-title" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <AlertTriangle size={16} style={{ color: "var(--accent-rose)" }} />
          At-Risk Students
        </div>
        <span className="badge badge-danger">{atRisk.length} critical</span>
      </div>
      {atRisk.length === 0 ? (
        <div style={{ textAlign: "center", padding: "20px 0", color: "var(--text-muted)", fontSize: 13 }}>
          ✓ No students at critical risk
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {atRisk.map(s => (
            <div key={s.id} style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: "12px 14px", background: "rgba(244,63,94,0.05)",
              border: "1px solid rgba(244,63,94,0.15)", borderRadius: "var(--radius-md)",
            }}>
              <div className="avatar" style={{ background: "rgba(244,63,94,0.3)", fontSize: 11 }}>{s.avatar}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "white" }}>{s.name}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{s.batch} · {s.attendance}% attendance</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{
                  fontFamily: "Outfit, sans-serif", fontSize: 22, fontWeight: 800,
                  color: s.passProb < 35 ? "var(--accent-rose)" : "var(--accent-amber)",
                }}>
                  {s.passProb}%
                </div>
                <div style={{ fontSize: 10, color: "var(--text-muted)" }}>pass prob</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function DashboardPage() {
  const { students, teachers } = useApp();

  // Compute live KPIs
  const todayAttendance = students.length
    ? Math.round(students.reduce((a,b) => a + b.attendance, 0) / students.length)
    : 0;
  const feePending = students.filter(s => s.fee !== "Paid").length;
  const passRate = students.length
    ? Math.round(students.reduce((a,b) => a + b.passProb, 0) / students.length)
    : 0;

  const attendanceGaugeData = [
    { name: "Attendance", value: todayAttendance, fill: "#7C3AED" },
    { name: "bg", value: 100 - todayAttendance, fill: "rgba(255,255,255,0.06)" },
  ];

  return (
    <>
      <Topbar title="Command Center" subtitle={`Session 2024–25 · April 30, 2026`} />
      <main className="page-body">

        {/* ─── KPI Row ─── */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
            <div>
              <h1 className="page-title">Dashboard</h1>
              <p className="page-subtitle">Real-time academy intelligence</p>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn btn-secondary btn-sm">
                <BookOpen size={14} /> Export Report
              </button>
              <button className="btn btn-primary btn-sm">
                <Brain size={14} /> AI Insights
              </button>
            </div>
          </div>

          <div className="grid-stats">
            <KpiCard title="Total Students"    value={students.length}  icon={Users}         color="#7C3AED" delay={0.05} />
            <KpiCard title="Active Teachers"    value={teachers.length}  icon={GraduationCap} color="#06B6D4" delay={0.1}  />
            <KpiCard title="Today's Attendance" value={todayAttendance}   unit="%" icon={CalendarCheck} color="#10B981" delay={0.15} />
            <KpiCard title="Fee Defaulters"     value={feePending}        icon={Wallet}        color="#F59E0B" badge="badge-warning" delay={0.2} />
          </div>
        </div>

        {/* ─── Second Row: Revenue + Attendance Gauge ─── */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 20 }}>
          {/* Revenue Area Chart */}
          <div className="card animate-fade-up stagger-1" style={{ opacity: 0 }}>
            <div className="section-header">
              <div className="section-title">Fee Collection</div>
              <div style={{ display: "flex", gap: 16, fontSize: 12, color: "var(--text-muted)" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: "#7C3AED" }} />Collected
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: "#F59E0B" }} />Pending
                </span>
              </div>
            </div>
            <div style={{ height: 220 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="collectedGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#7C3AED" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="pendingGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#F59E0B" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}K`} />
                  <Tooltip content={<ChartTooltip />} />
                  <Area type="monotone" dataKey="collected" name="Collected" stroke="#7C3AED" strokeWidth={2} fill="url(#collectedGrad)" dot={false} />
                  <Area type="monotone" dataKey="pending"   name="Pending"   stroke="#F59E0B" strokeWidth={2} fill="url(#pendingGrad)"   dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Attendance Gauge */}
          <div className="card animate-fade-up stagger-2" style={{ opacity: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div className="section-title" style={{ marginBottom: 16, alignSelf: "flex-start" }}>Today's Attendance</div>
            <div style={{ position: "relative", width: 180, height: 180 }}>
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart innerRadius="70%" outerRadius="100%" data={attendanceGaugeData} startAngle={90} endAngle={-270}>
                  <RadialBar dataKey="value" cornerRadius={8} background={{ fill: "rgba(255,255,255,0.04)" }}>
                    {attendanceGaugeData.map((entry, index) => (
                      <Cell key={index} fill={entry.fill} />
                    ))}
                  </RadialBar>
                </RadialBarChart>
              </ResponsiveContainer>
              <div style={{
                position: "absolute", inset: 0, display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
              }}>
                <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 34, fontWeight: 800, color: "white", letterSpacing: "-0.03em" }}>
                  {todayAttendance}%
                </div>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{students.filter(s => s.attendance >= 75).length}/{students.length} present</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 20, marginTop: 16, fontSize: 12 }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ color: "var(--status-success)", fontWeight: 700, fontSize: 18 }}>155</div>
                <div style={{ color: "var(--text-muted)" }}>Present</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ color: "var(--accent-rose)", fontWeight: 700, fontSize: 18 }}>9</div>
                <div style={{ color: "var(--text-muted)" }}>Absent</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ color: "var(--accent-amber)", fontWeight: 700, fontSize: 18 }}>4</div>
                <div style={{ color: "var(--text-muted)" }}>Late</div>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Third Row: Monthly Attendance Bar + At-Risk ─── */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 20 }}>
          {/* Monthly Attendance */}
          <div className="card animate-fade-up stagger-3" style={{ opacity: 0 }}>
            <div className="section-header">
              <div className="section-title">Monthly Attendance Rate</div>
            </div>
            <div style={{ height: 200 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyAttendance} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[70, 100]} tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="rate" name="Attendance %" radius={[6, 6, 0, 0]}>
                    {monthlyAttendance.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={entry.rate >= 90 ? "#10B981" : entry.rate >= 85 ? "#7C3AED" : entry.rate >= 80 ? "#F59E0B" : "#F43F5E"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* At-Risk */}
          <AtRiskWidget />
        </div>

        {/* ─── Bottom Row: Top Students + Batch Overview + Teacher Rank ─── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
          {/* Top Students */}
          <div className="card animate-fade-up stagger-1" style={{ opacity: 0 }}>
            <div className="section-header">
              <div className="section-title">Top Performers</div>
              <Trophy size={15} style={{ color: "var(--accent-gold)" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {students.filter(s => s.passProb >= 85).slice(0, 4).map((s, i) => (
                <div key={s.id} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: 6,
                    background: i === 0 ? "linear-gradient(135deg, #D4A853, #F59E0B)" : i === 1 ? "rgba(255,255,255,0.1)" : "rgba(205,127,50,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 11, fontWeight: 800,
                    color: i === 0 ? "white" : "var(--text-muted)",
                    flexShrink: 0,
                  }}>{i + 1}</div>
                  <div className="avatar" style={{ width: 28, height: 28, fontSize: 10 }}>{s.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "white" }}>{s.name}</div>
                    <div style={{ fontSize: 10, color: "var(--text-muted)" }}>{s.batch}</div>
                  </div>
                  <div style={{
                    fontFamily: "Outfit, sans-serif", fontSize: 18, fontWeight: 800,
                    color: "var(--accent-emerald)",
                  }}>{s.passProb}%</div>
                </div>
              ))}
            </div>
          </div>

          {/* Batch Overview */}
          <div className="card animate-fade-up stagger-2" style={{ opacity: 0 }}>
            <div className="section-header">
              <div className="section-title">Batch Overview</div>
              <span className="badge badge-neutral">{batches.length} active</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {batches.slice(0, 5).map(b => (
                <div key={b.name} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    fontSize: 11, fontWeight: 700, color: "var(--accent-primary)",
                    background: "rgba(124,58,237,0.12)", padding: "3px 8px",
                    borderRadius: 6, flexShrink: 0, width: 74, textAlign: "center",
                  }}>{b.name}</div>
                  <div style={{ flex: 1 }}>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${b.passRate}%` }} />
                    </div>
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-secondary)", width: 34, textAlign: "right" }}>
                    {b.passRate}%
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="card animate-fade-up stagger-3" style={{ opacity: 0 }}>
            <div className="section-header">
              <div className="section-title">Quick Stats</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { label: "Avg Pass Rate",           value: `${passRate}%`,        color: "var(--accent-emerald)", icon: CheckCircle },
                { label: "Fee Defaulters",          value: feePending,             color: "var(--accent-cyan)",    icon: BookOpen },
                { label: "Total Teachers",          value: teachers.length,        color: "var(--accent-primary)", icon: GraduationCap },
                { label: "Total Students",          value: students.length,        color: "var(--accent-gold)",    icon: Wallet },
              ].map(stat => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                      background: `${stat.color}18`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <Icon size={16} style={{ color: stat.color }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{stat.label}</div>
                    </div>
                    <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 20, fontWeight: 800, color: "white" }}>
                      {stat.value}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ─── Recent Notifications ─── */}
        <div className="card animate-fade-up" style={{ opacity: 0, marginTop: 20 }}>
          <div className="section-header">
            <div className="section-title">Recent Activity</div>
            <button className="btn btn-ghost btn-sm">View All</button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {notifications.map((n, i) => (
              <div key={n.id} style={{
                display: "flex", alignItems: "center", gap: 14, padding: "12px 0",
                borderBottom: i < notifications.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
              }}>
                <div style={{
                  width: 8, height: 8, borderRadius: "50%", flexShrink: 0,
                  background: n.type === "alert" ? "var(--accent-rose)" : n.type === "fee" ? "var(--accent-amber)" : n.type === "test" ? "var(--accent-cyan)" : "var(--text-muted)",
                  boxShadow: `0 0 8px currentColor`,
                }} />
                <div style={{ flex: 1, fontSize: 13, color: "var(--text-secondary)" }}>{n.message}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", flexShrink: 0 }}>{n.time}</div>
              </div>
            ))}
          </div>
        </div>

      </main>
    </>
  );
}
