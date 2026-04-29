"use client";

import Topbar from "@/components/Topbar";
import {
  revenueData, monthlyAttendance, students, teachers, batches, kpiData,
} from "@/lib/data";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend,
} from "recharts";
import { BarChart3, Download, TrendingUp, Users, GraduationCap } from "lucide-react";

const ChartTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <div style={{ color: "var(--text-muted)", fontSize: 11, marginBottom: 6 }}>{label}</div>
      {payload.map((p: any, i: number) => (
        <div key={i} style={{ display: "flex", gap: 8, marginBottom: 3 }}>
          <div style={{ width: 8, height: 8, borderRadius: 2, background: p.color, marginTop: 2 }} />
          <span style={{ color: "var(--text-secondary)" }}>{p.name}:</span>
          <span style={{ color: "white", fontWeight: 600 }}>
            {typeof p.value === "number" && p.value > 999 ? `₨${(p.value/1000).toFixed(0)}K` : p.value}
          </span>
        </div>
      ))}
    </div>
  );
};

const RISK_PIE = [
  { name: "Safe",    value: students.filter(s => s.risk === "none").length,     fill: "#10B981" },
  { name: "Low",     value: students.filter(s => s.risk === "low").length,      fill: "#06B6D4" },
  { name: "Medium",  value: students.filter(s => s.risk === "medium").length,   fill: "#F59E0B" },
  { name: "High",    value: students.filter(s => s.risk === "high").length,     fill: "#F43F5E" },
  { name: "Critical",value: students.filter(s => s.risk === "critical").length, fill: "#FF1744" },
];

export default function ReportsPage() {
  return (
    <>
      <Topbar title="Reports & Analytics" subtitle="Comprehensive academy intelligence" />
      <main className="page-body">

        <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h1 className="page-title">Reports & Analytics</h1>
            <p className="page-subtitle">Full-spectrum data insights for April 2026</p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <select className="input" style={{ width: 140 }}>
              <option>April 2026</option>
              <option>March 2026</option>
              <option>February 2026</option>
            </select>
            <button className="btn btn-secondary"><Download size={14} /> Download PDF</button>
          </div>
        </div>

        {/* Top KPIs */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 24 }}>
          {[
            { label: "Total Revenue (Apr)", value: "₨12.4L",           color: "#D4A853", icon: TrendingUp },
            { label: "Student Enrollment",  value: kpiData.totalStudents, color: "#7C3AED", icon: Users },
            { label: "Pass Rate (Overall)", value: `${kpiData.passRate}%`,color: "#10B981", icon: BarChart3 },
            { label: "Faculty Strength",    value: teachers.length,      color: "#06B6D4", icon: GraduationCap },
          ].map(s => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="stat-card animate-fade-up" style={{ opacity: 0 }}>
                <Icon size={18} style={{ color: s.color, marginBottom: 10 }} />
                <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 30, fontWeight: 800, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{s.label}</div>
              </div>
            );
          })}
        </div>

        {/* Revenue & Attendance Side by Side */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
          <div className="card animate-fade-up stagger-1" style={{ opacity: 0 }}>
            <div className="section-header">
              <div className="section-title">Revenue Trend (Oct–Apr)</div>
            </div>
            <div style={{ height: 220 }}>
              <ResponsiveContainer>
                <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="rv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#D4A853" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#D4A853" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}K`} />
                  <Tooltip content={<ChartTooltip />} />
                  <Area type="monotone" dataKey="collected" name="Collected" stroke="#D4A853" strokeWidth={2.5} fill="url(#rv)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card animate-fade-up stagger-2" style={{ opacity: 0 }}>
            <div className="section-header">
              <div className="section-title">Attendance Rate Trend</div>
            </div>
            <div style={{ height: 220 }}>
              <ResponsiveContainer>
                <LineChart data={monthlyAttendance} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[70, 100]} tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Line type="monotone" dataKey="rate" name="Rate %" stroke="#10B981" strokeWidth={2.5} dot={{ fill: "#10B981", r: 4 }} activeDot={{ r: 7, fill: "#06B6D4" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Batch Pass Rate + Risk Distribution */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 20 }}>
          <div className="card animate-fade-up stagger-1" style={{ opacity: 0 }}>
            <div className="section-header">
              <div className="section-title">Batch Pass Rate Comparison</div>
            </div>
            <div style={{ height: 230 }}>
              <ResponsiveContainer>
                <BarChart data={batches} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="name" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[60, 100]} tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="passRate" name="Pass Rate %" radius={[6,6,0,0]}>
                    {batches.map((b, i) => (
                      <Cell key={i} fill={b.passRate >= 85 ? "#10B981" : b.passRate >= 75 ? "#7C3AED" : b.passRate >= 70 ? "#F59E0B" : "#F43F5E"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Risk Distribution Pie */}
          <div className="card animate-fade-up stagger-2" style={{ opacity: 0 }}>
            <div className="section-header">
              <div className="section-title">Student Risk Distribution</div>
            </div>
            <div style={{ height: 230 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={RISK_PIE} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={3} cornerRadius={4}>
                    {RISK_PIE.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: "var(--bg-elevated)", border: "1px solid var(--border-medium)", borderRadius: 10, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 14px", marginTop: 8 }}>
              {RISK_PIE.map(r => (
                <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "var(--text-muted)" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: r.fill }} />
                  {r.name} ({r.value})
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Batch Summary Table */}
        <div className="card animate-fade-up" style={{ opacity: 0, padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border-subtle)" }}>
            <div className="section-title">Batch Performance Summary</div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ paddingLeft: 24 }}>Batch</th>
                <th>Class Teacher</th>
                <th>Students</th>
                <th>Monthly Fee</th>
                <th>Pass Rate</th>
                <th>Performance</th>
              </tr>
            </thead>
            <tbody>
              {batches.map((b, i) => (
                <tr key={b.name} className="animate-fade-up" style={{ opacity: 0, animationDelay: `${i * 0.04}s` }}>
                  <td style={{ paddingLeft: 24 }}>
                    <span style={{
                      background: "rgba(124,58,237,0.1)", color: "#A78BFA",
                      padding: "4px 10px", borderRadius: 6, fontSize: 13, fontWeight: 700,
                    }}>{b.name}</span>
                  </td>
                  <td style={{ color: "white", fontWeight: 500 }}>{b.teacher}</td>
                  <td style={{ fontWeight: 700 }}>{b.students}</td>
                  <td style={{ fontFamily: "JetBrains Mono, monospace", color: "var(--accent-gold)" }}>₨{b.fee}</td>
                  <td>
                    <span style={{
                      fontFamily: "Outfit, sans-serif", fontWeight: 800, fontSize: 18,
                      color: b.passRate >= 85 ? "#10B981" : b.passRate >= 75 ? "#06B6D4" : b.passRate >= 70 ? "#F59E0B" : "#F43F5E",
                    }}>{b.passRate}%</span>
                  </td>
                  <td style={{ minWidth: 140 }}>
                    <div className="progress-track">
                      <div style={{
                        height: "100%", borderRadius: 99, width: `${b.passRate}%`,
                        background: b.passRate >= 85 ? "#10B981" : b.passRate >= 75 ? "#7C3AED" : "#F59E0B",
                        boxShadow: `0 0 8px ${b.passRate >= 85 ? "#10B981" : "#7C3AED"}60`,
                      }} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </main>
    </>
  );
}
