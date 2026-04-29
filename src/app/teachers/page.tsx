"use client";

import Topbar from "@/components/Topbar";
import { useApp } from "@/lib/store";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { GraduationCap, UserPlus, Star, Clock, CheckCircle, ChevronRight, Pencil, Trash2 } from "lucide-react";
import TeacherFormModal from "@/components/TeacherFormModal";
import ConfirmDialog from "@/components/ConfirmDialog";
import { useState } from "react";
import type { Teacher } from "@/lib/store";

const ChartTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <div style={{ color: "var(--text-muted)", fontSize: 11, marginBottom: 6 }}>{label}</div>
      {payload.map((p: any, i: number) => (
        <div key={i} style={{ display: "flex", gap: 8, marginBottom: 3 }}>
          <div style={{ width: 8, height: 8, borderRadius: 2, background: p.color, marginTop: 2 }} />
          <span style={{ color: "var(--text-secondary)" }}>{p.name}:</span>
          <span style={{ color: "white", fontWeight: 600 }}>{p.value}</span>
        </div>
      ))}
    </div>
  );
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div style={{ display: "flex", gap: 3 }}>
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={12}
          fill={i <= Math.round(rating) ? "#D4A853" : "none"}
          stroke={i <= Math.round(rating) ? "#D4A853" : "rgba(255,255,255,0.2)"} />
      ))}
      <span style={{ fontSize: 12, color: "var(--text-muted)", marginLeft: 4 }}>{rating}</span>
    </div>
  );
}

export default function TeachersPage() {
  const { teachers, deleteTeacher } = useApp();

  const [showAdd, setShowAdd]         = useState(false);
  const [editTarget, setEditTarget]   = useState<Teacher | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Teacher | null>(null);

  const avgRating = teachers.length
    ? (teachers.reduce((a,b) => a + b.rating, 0) / teachers.length).toFixed(1)
    : "—";

  const perfData = teachers.map(t => ({
    name: t.name.split(" ").slice(-1)[0],
    attendance: t.attendance,
    classes: t.classesThisMonth,
  }));

  return (
    <>
      <Topbar title="Teachers" subtitle={`${teachers.length} faculty members`} />
      <main className="page-body">

        <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h1 className="page-title">Teacher Management</h1>
            <p className="page-subtitle">Track performance, attendance & teaching analytics</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowAdd(true)}>
            <UserPlus size={15} /> Add Teacher
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 24 }}>
          {[
            { label: "Total Teachers",      value: teachers.length, icon: GraduationCap, color: "#7C3AED" },
            { label: "Avg Attendance",       value: teachers.length ? `${Math.round(teachers.reduce((a,b) => a + b.attendance, 0) / teachers.length)}%` : "—", icon: CheckCircle, color: "#10B981" },
            { label: "Avg Rating",           value: avgRating,       icon: Star,          color: "#D4A853" },
            { label: "Total Late Arrivals",  value: teachers.reduce((a,b) => a + b.late, 0), icon: Clock, color: "#F59E0B" },
          ].map(stat => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="stat-card animate-fade-up" style={{ opacity: 0 }}>
                <Icon size={18} style={{ color: stat.color, marginBottom: 10 }} />
                <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 30, fontWeight: 800, color: stat.color }}>{stat.value}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Charts Row */}
        {teachers.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 20 }}>
            <div className="card animate-fade-up" style={{ opacity: 0 }}>
              <div className="section-header">
                <div className="section-title">Attendance & Classes Overview</div>
              </div>
              <div style={{ height: 220 }}>
                <ResponsiveContainer>
                  <BarChart data={perfData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }} barCategoryGap="30%">
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="name" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<ChartTooltip />} />
                    <Bar dataKey="attendance" name="Attendance %" fill="#10B981" radius={[5,5,0,0]} />
                    <Bar dataKey="classes"    name="Classes/Mo"  fill="#7C3AED" radius={[5,5,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card animate-fade-up" style={{ opacity: 0 }}>
              <div className="section-title" style={{ marginBottom: 16 }}>Late Arrival Tracker</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[...teachers].sort((a,b) => b.late - a.late).slice(0,6).map(t => (
                  <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div className="avatar" style={{ width: 28, height: 28, fontSize: 10 }}>{t.avatar}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "white" }}>{t.name.split(" ").slice(-1)[0]}</div>
                      <div style={{ fontSize: 10, color: "var(--text-muted)" }}>{t.subject}</div>
                    </div>
                    <div style={{
                      fontFamily: "Outfit, sans-serif", fontSize: 20, fontWeight: 800,
                      color: t.late === 0 ? "#10B981" : t.late <= 3 ? "#F59E0B" : "#F43F5E",
                    }}>{t.late}</div>
                    <div style={{ fontSize: 10, color: "var(--text-muted)" }}>late</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Table */}
        {teachers.length === 0 ? (
          <div className="card" style={{ padding: 48, textAlign: "center" }}>
            <GraduationCap size={36} style={{ color: "var(--text-muted)", margin: "0 auto 12px" }} />
            <div style={{ fontSize: 16, fontWeight: 600, color: "var(--text-secondary)" }}>No teachers added yet</div>
            <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 6 }}>Click 'Add Teacher' to add your first faculty member.</div>
          </div>
        ) : (
          <div className="card animate-fade-up" style={{ opacity: 0, padding: 0, overflow: "hidden" }}>
            <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border-subtle)" }}>
              <div className="section-title">Faculty Directory</div>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th style={{ paddingLeft: 24 }}>Teacher</th>
                  <th>Subject</th>
                  <th>Batches</th>
                  <th>Classes/Mo</th>
                  <th>Attendance</th>
                  <th>Late</th>
                  <th>Rating</th>
                  <th>Salary</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {teachers.map((t, i) => (
                  <tr key={t.id} className="animate-fade-up" style={{ opacity: 0, animationDelay: `${i * 0.04}s` }}>
                    <td style={{ paddingLeft: 24 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div className="avatar">{t.avatar}</div>
                        <div>
                          <div style={{ fontWeight: 600, color: "white" }}>{t.name}</div>
                          <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{t.id}</div>
                        </div>
                      </div>
                    </td>
                    <td><span style={{ background: "rgba(6,182,212,0.1)", color: "var(--accent-cyan)", padding: "3px 9px", borderRadius: 6, fontSize: 12, fontWeight: 600 }}>{t.subject}</span></td>
                    <td style={{ fontWeight: 700 }}>{t.batches}</td>
                    <td style={{ fontWeight: 700 }}>{t.classesThisMonth}</td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div className="progress-track" style={{ width: 60 }}>
                          <div style={{ height: "100%", borderRadius: 99, width: `${t.attendance}%`, background: t.attendance >= 90 ? "#10B981" : "#F59E0B" }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 700, color: t.attendance >= 90 ? "#10B981" : "#F59E0B" }}>{t.attendance}%</span>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${t.late === 0 ? "badge-success" : t.late <= 3 ? "badge-warning" : "badge-danger"}`}>{t.late}×</span>
                    </td>
                    <td><StarRating rating={t.rating} /></td>
                    <td style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 13, color: "var(--accent-emerald)" }}>₨{t.salary.toLocaleString()}</td>
                    <td>
                      <div style={{ display: "flex", gap: 4 }}>
                        <button className="btn btn-ghost btn-icon btn-sm" onClick={() => setEditTarget(t)} title="Edit"><Pencil size={13} /></button>
                        <button className="btn btn-ghost btn-icon btn-sm" onClick={() => setDeleteTarget(t)} title="Delete" style={{ color: "var(--accent-rose)" }}><Trash2 size={13} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </main>

      <TeacherFormModal open={showAdd} onClose={() => setShowAdd(false)} />
      <TeacherFormModal open={!!editTarget} onClose={() => setEditTarget(null)} editTeacher={editTarget} />
      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteTeacher(deleteTarget.id)}
        title="Remove Teacher"
        message={`Remove ${deleteTarget?.name} from the faculty? This cannot be undone.`}
        confirmLabel="Remove Teacher"
      />
    </>
  );
}
