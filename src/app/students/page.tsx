"use client";

import Topbar from "@/components/Topbar";
import { useApp, getRiskBadge, getFeeBadge } from "@/lib/store";
import { LineChart, Line, ResponsiveContainer } from "recharts";
import { Users, Search, Filter, UserPlus, ChevronRight, Brain, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import StudentFormModal from "@/components/StudentFormModal";
import ConfirmDialog from "@/components/ConfirmDialog";
import type { Student } from "@/lib/store";

function MiniSparkline({ scores, color }: { scores: number[]; color: string }) {
  if (!scores.length) return <span style={{ fontSize: 11, color: "var(--text-muted)" }}>No data</span>;
  const data = scores.map((s, i) => ({ t: i + 1, v: s }));
  return (
    <div style={{ width: 100, height: 36 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <Line type="monotone" dataKey="v" stroke={color} strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function PassProbBar({ value }: { value: number }) {
  const color = value >= 80 ? "var(--accent-emerald)" : value >= 60 ? "var(--accent-amber)" : value >= 40 ? "var(--accent-rose)" : "#FF1744";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 18, fontWeight: 800, color, minWidth: 46 }}>{value}%</div>
      <div style={{ flex: 1, minWidth: 60 }}>
        <div className="progress-track">
          <div style={{ height: "100%", borderRadius: 99, width: `${value}%`, background: color, transition: "width 0.6s ease" }} />
        </div>
      </div>
    </div>
  );
}

export default function StudentsPage() {
  const { students, deleteStudent } = useApp();

  const [search, setSearch]       = useState("");
  const [filterRisk, setFilterRisk]   = useState("all");
  const [filterBatch, setFilterBatch] = useState("all");
  const [showAdd, setShowAdd]     = useState(false);
  const [editTarget, setEditTarget]   = useState<Student | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Student | null>(null);

  const batches = Array.from(new Set(students.map(s => s.batch))).sort();

  const filtered = students.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.id.toLowerCase().includes(search.toLowerCase());
    const matchRisk   = filterRisk === "all"  || s.risk  === filterRisk;
    const matchBatch  = filterBatch === "all" || s.batch === filterBatch;
    return matchSearch && matchRisk && matchBatch;
  });

  return (
    <>
      <Topbar title="Students" subtitle={`${students.length} enrolled`} />
      <main className="page-body">

        {/* Header */}
        <div className="page-header" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div>
            <h1 className="page-title">Student Management</h1>
            <p className="page-subtitle">Track performance, attendance & pass probability</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowAdd(true)}>
            <UserPlus size={15} /> Enroll Student
          </button>
        </div>

        {/* Summary Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 24 }}>
          {[
            { label: "Total Students",   value: students.length,                                         color: "#7C3AED" },
            { label: "At Risk",          value: students.filter(s => s.risk === "high" || s.risk === "critical").length, color: "#F43F5E" },
            { label: "Fee Defaulters",   value: students.filter(s => s.fee !== "Paid").length,           color: "#F59E0B" },
            { label: "Avg Pass Prob",    value: students.length ? `${Math.round(students.reduce((a,b) => a + b.passProb, 0) / students.length)}%` : "—", color: "#10B981" },
          ].map(stat => (
            <div key={stat.label} className="card" style={{ padding: "16px 20px" }}>
              <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 28, fontWeight: 800, color: stat.color }}>{stat.value}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="card" style={{ padding: "14px 18px", marginBottom: 16 }}>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 8, flex: 1, minWidth: 200,
              background: "var(--bg-elevated)", border: "1px solid var(--border-medium)",
              borderRadius: "var(--radius-md)", padding: "9px 14px",
            }}>
              <Search size={14} style={{ color: "var(--text-muted)" }} />
              <input
                placeholder="Search by name or ID…"
                value={search} onChange={e => setSearch(e.target.value)}
                style={{ background: "none", border: "none", outline: "none", color: "var(--text-primary)", fontSize: 13, width: "100%", fontFamily: "Inter, sans-serif" }}
              />
            </div>
            <select className="input" style={{ width: 160 }} value={filterBatch} onChange={e => setFilterBatch(e.target.value)}>
              <option value="all">All Batches</option>
              {batches.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
            <select className="input" style={{ width: 160 }} value={filterRisk} onChange={e => setFilterRisk(e.target.value)}>
              <option value="all">All Risk Levels</option>
              <option value="none">Safe</option>
              <option value="low">Low Risk</option>
              <option value="medium">Medium Risk</option>
              <option value="high">High Risk</option>
              <option value="critical">Critical</option>
            </select>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "var(--text-muted)" }}>
              <Filter size={13} /> {filtered.length} result{filtered.length !== 1 ? "s" : ""}
            </div>
          </div>
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <div className="card" style={{ padding: 48, textAlign: "center" }}>
            <Users size={36} style={{ color: "var(--text-muted)", margin: "0 auto 12px" }} />
            <div style={{ fontSize: 16, fontWeight: 600, color: "var(--text-secondary)" }}>No students found</div>
            <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 6 }}>
              {students.length === 0 ? "Click 'Enroll Student' to add your first student." : "Try adjusting your search or filters."}
            </div>
          </div>
        ) : (
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ overflowX: "auto" }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{ paddingLeft: 24 }}>Student</th>
                    <th>Batch</th>
                    <th>Attendance</th>
                    <th>Score Trend</th>
                    <th>Pass Probability</th>
                    <th>Fee Status</th>
                    <th>Risk</th>
                    <th>AI Insight</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((s, i) => (
                    <tr key={s.id} className="animate-fade-up" style={{ opacity: 0, animationDelay: `${i * 0.03}s` }}>
                      <td style={{ paddingLeft: 24 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          <div className="avatar">{s.avatar}</div>
                          <div>
                            <div style={{ fontSize: 13, fontWeight: 600, color: "white" }}>{s.name}</div>
                            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{s.id} · {s.grade}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span style={{ background: "rgba(124,58,237,0.1)", color: "#A78BFA", padding: "3px 9px", borderRadius: 6, fontSize: 12, fontWeight: 600 }}>{s.batch}</span>
                      </td>
                      <td>
                        <span style={{
                          fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: 16,
                          color: s.attendance >= 85 ? "var(--accent-emerald)" : s.attendance >= 70 ? "var(--accent-amber)" : "var(--accent-rose)",
                        }}>{s.attendance}%</span>
                      </td>
                      <td>
                        <MiniSparkline scores={s.scores} color={s.risk === "none" || s.risk === "low" ? "#10B981" : s.risk === "medium" ? "#F59E0B" : "#F43F5E"} />
                      </td>
                      <td style={{ minWidth: 160 }}>
                        <PassProbBar value={s.passProb} />
                      </td>
                      <td><span className={`badge ${getFeeBadge(s.fee)}`}>{s.fee}</span></td>
                      <td><span className={`badge ${getRiskBadge(s.risk)}`}>{s.risk === "none" ? "Safe" : s.risk}</span></td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "var(--accent-cyan)", background: "rgba(6,182,212,0.08)", padding: "4px 8px", borderRadius: 6 }}>
                          <Brain size={11} />
                          {s.passProb >= 80 ? "On Track" : s.passProb >= 60 ? "Needs Focus" : "Intervention"}
                        </div>
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: 4 }}>
                          <button className="btn btn-ghost btn-icon btn-sm" onClick={() => setEditTarget(s)} title="Edit">
                            <Pencil size={13} />
                          </button>
                          <button className="btn btn-ghost btn-icon btn-sm" onClick={() => setDeleteTarget(s)} title="Delete" style={{ color: "var(--accent-rose)" }}>
                            <Trash2 size={13} />
                          </button>
                          <Link href={`/students/${s.id}`}>
                            <button className="btn btn-ghost btn-icon btn-sm" title="View Profile">
                              <ChevronRight size={15} />
                            </button>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </main>

      {/* Modals */}
      <StudentFormModal open={showAdd} onClose={() => setShowAdd(false)} />
      <StudentFormModal open={!!editTarget} onClose={() => setEditTarget(null)} editStudent={editTarget} />
      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteStudent(deleteTarget.id)}
        title="Remove Student"
        message={`Are you sure you want to remove ${deleteTarget?.name} from the academy? This action cannot be undone.`}
        confirmLabel="Remove Student"
      />
    </>
  );
}
