"use client";

import Topbar from "@/components/Topbar";
import { attendanceData, monthlyAttendance, students } from "@/lib/data";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Cell,
} from "recharts";
import { CalendarCheck, UserCheck, UserX, Clock, Download, CheckCircle } from "lucide-react";
import { useState } from "react";

const ChartTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <div style={{ color: "var(--text-muted)", fontSize: 11, marginBottom: 6 }}>{label}</div>
      {payload.map((p: any, i: number) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
          <div style={{ width: 8, height: 8, borderRadius: 2, background: p.color }} />
          <span style={{ color: "var(--text-secondary)" }}>{p.name}:</span>
          <span style={{ color: "white", fontWeight: 600 }}>{p.value}</span>
        </div>
      ))}
    </div>
  );
};

const today = {
  date: "Thursday, 30 April 2026",
  batch: "MDCAT-A",
};

export default function AttendancePage() {
  const [markedAs, setMarkedAs] = useState<Record<string, string>>({});
  const batchStudents = students.filter(s => s.batch === "MDCAT-A");

  const mark = (id: string, status: string) => {
    setMarkedAs(prev => ({ ...prev, [id]: status }));
  };

  const presentCount = Object.values(markedAs).filter(v => v === "P").length;
  const absentCount  = Object.values(markedAs).filter(v => v === "A").length;
  const lateCount    = Object.values(markedAs).filter(v => v === "L").length;

  return (
    <>
      <Topbar title="Attendance" subtitle="Mark, track & analyze daily attendance" />
      <main className="page-body">

        <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h1 className="page-title">Attendance System</h1>
            <p className="page-subtitle">{today.date}</p>
          </div>
          <button className="btn btn-secondary"><Download size={14} /> Export CSV</button>
        </div>

        {/* Quick Summary Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 24 }}>
          {[
            { label: "Present Today",   value: attendanceData[3].present, icon: UserCheck, color: "#10B981" },
            { label: "Absent Today",    value: attendanceData[3].absent,  icon: UserX,     color: "#F43F5E" },
            { label: "Late Arrivals",   value: attendanceData[3].late,    icon: Clock,     color: "#F59E0B" },
            { label: "Attendance Rate", value: `${Math.round((attendanceData[3].present / attendanceData[3].total) * 100)}%`, icon: CalendarCheck, color: "#7C3AED" },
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

        {/* Charts Row */}
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 16, marginBottom: 24 }}>
          {/* Weekly Stacked Bar */}
          <div className="card animate-fade-up stagger-1" style={{ opacity: 0 }}>
            <div className="section-header">
              <div className="section-title">Weekly Overview</div>
            </div>
            <div style={{ height: 220 }}>
              <ResponsiveContainer>
                <BarChart data={attendanceData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="date" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="present" name="Present" stackId="a" fill="#10B981" radius={[0,0,0,0]} />
                  <Bar dataKey="absent"  name="Absent"  stackId="a" fill="#F43F5E" radius={[0,0,0,0]} />
                  <Bar dataKey="late"    name="Late"    stackId="a" fill="#F59E0B" radius={[6,6,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Monthly Trend */}
          <div className="card animate-fade-up stagger-2" style={{ opacity: 0 }}>
            <div className="section-header">
              <div className="section-title">Monthly Rate Trend</div>
            </div>
            <div style={{ height: 220 }}>
              <ResponsiveContainer>
                <LineChart data={monthlyAttendance} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[70, 100]} tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Line type="monotone" dataKey="rate" name="Rate %" stroke="#7C3AED" strokeWidth={2.5} dot={{ fill: "#7C3AED", r: 4 }} activeDot={{ r: 7, fill: "#06B6D4" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Live Attendance Marking */}
        <div className="card animate-fade-up" style={{ opacity: 0 }}>
          <div className="section-header">
            <div>
              <div className="section-title">Mark Today's Attendance — {today.batch}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{batchStudents.length} students in batch</div>
            </div>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
                P: <span style={{ color: "#10B981", fontWeight: 700 }}>{presentCount}</span>
                &nbsp;A: <span style={{ color: "#F43F5E", fontWeight: 700 }}>{absentCount}</span>
                &nbsp;L: <span style={{ color: "#F59E0B", fontWeight: 700 }}>{lateCount}</span>
              </span>
              <button className="btn btn-primary btn-sm">
                <CheckCircle size={13} /> Submit Attendance
              </button>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 10 }}>
            {students.slice(0, 8).map(s => {
              const status = markedAs[s.id] || null;
              return (
                <div key={s.id} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "12px 14px", borderRadius: "var(--radius-md)",
                  border: `1px solid ${status === "P" ? "rgba(16,185,129,0.3)" : status === "A" ? "rgba(244,63,94,0.3)" : status === "L" ? "rgba(245,158,11,0.3)" : "var(--border-subtle)"}`,
                  background: status === "P" ? "rgba(16,185,129,0.06)" : status === "A" ? "rgba(244,63,94,0.06)" : status === "L" ? "rgba(245,158,11,0.06)" : "var(--bg-elevated)",
                  transition: "all 0.2s ease",
                }}>
                  <div className="avatar">{s.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "white" }}>{s.name}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{s.id}</div>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    {[
                      { code: "P", label: "P", color: "#10B981" },
                      { code: "A", label: "A", color: "#F43F5E" },
                      { code: "L", label: "L", color: "#F59E0B" },
                    ].map(opt => (
                      <button
                        key={opt.code}
                        onClick={() => mark(s.id, opt.code)}
                        style={{
                          width: 30, height: 30, borderRadius: 8, border: `1.5px solid ${opt.color}40`,
                          background: status === opt.code ? opt.color : "transparent",
                          color: status === opt.code ? "white" : opt.color,
                          fontSize: 12, fontWeight: 700, cursor: "pointer",
                          transition: "all 0.15s ease",
                        }}
                      >{opt.label}</button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* At-Risk Table */}
        <div className="card animate-fade-up" style={{ opacity: 0, marginTop: 20 }}>
          <div className="section-header">
            <div className="section-title" style={{ color: "var(--accent-rose)" }}>Low Attendance Alert</div>
            <span className="badge badge-danger">2 critical</span>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ paddingLeft: 0 }}>Student</th>
                <th>Batch</th>
                <th>Attendance %</th>
                <th>Min Required</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {students.filter(s => s.attendance < 75).map(s => (
                <tr key={s.id}>
                  <td style={{ paddingLeft: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div className="avatar">{s.avatar}</div>
                      <div style={{ fontWeight: 600, color: "white" }}>{s.name}</div>
                    </div>
                  </td>
                  <td>{s.batch}</td>
                  <td><span style={{ color: s.attendance < 50 ? "#FF1744" : "var(--accent-rose)", fontWeight: 700, fontSize: 15 }}>{s.attendance}%</span></td>
                  <td style={{ color: "var(--text-muted)" }}>75%</td>
                  <td>
                    <span className={`badge ${s.attendance < 50 ? "badge-danger" : "badge-warning"}`}>
                      {s.attendance < 50 ? "Critical" : "Warning"}
                    </span>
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
