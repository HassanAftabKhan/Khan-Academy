"use client";

import Topbar from "@/components/Topbar";
import { useApp } from "@/lib/store";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { BookOpen, Plus, Target, TrendingUp, Award, Trash2 } from "lucide-react";
import TestFormModal from "@/components/TestFormModal";
import ConfirmDialog from "@/components/ConfirmDialog";
import { useState } from "react";
import type { Test } from "@/lib/store";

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

const typeBadge: Record<string, string> = { Quiz: "badge-info", Test: "badge-purple", Assignment: "badge-warning" };
const typeColor: Record<string, string> = { Quiz: "#06B6D4", Test: "#7C3AED", Assignment: "#F59E0B" };

export default function TestsPage() {
  const { tests, deleteTest } = useApp();

  const [showAdd, setShowAdd]         = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Test | null>(null);

  const chartData = tests.map(t => ({
    name: t.title.slice(0, 12) + (t.title.length > 12 ? "…" : ""),
    average: t.average,
    highest: t.highest,
    lowest: t.lowest,
  }));

  return (
    <>
      <Topbar title="Tests & Assessments" subtitle={`${tests.length} assessments logged`} />
      <main className="page-body">

        <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h1 className="page-title">Tests & Assessments</h1>
            <p className="page-subtitle">Performance analytics across all batches</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowAdd(true)}>
            <Plus size={15} /> Create Assessment
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 24 }}>
          {[
            { label: "Total Assessments",  value: tests.length, icon: BookOpen, color: "#7C3AED" },
            { label: "Overall Average",    value: tests.length ? `${Math.round(tests.reduce((a,b) => a + (b.total > 0 ? (b.average/b.total)*100 : 0), 0) / tests.length)}%` : "—", icon: TrendingUp, color: "#06B6D4" },
            { label: "Highest Score",      value: tests.length ? Math.max(...tests.map(t => t.highest)) : "—", icon: Award, color: "#10B981" },
            { label: "Quizzes",            value: tests.filter(t => t.type === "Quiz").length, icon: Target, color: "#F59E0B" },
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

        {/* Chart */}
        {tests.length > 0 && (
          <div className="card animate-fade-up" style={{ opacity: 0, marginBottom: 20 }}>
            <div className="section-header">
              <div className="section-title">Score Distribution</div>
              <div style={{ display: "flex", gap: 16, fontSize: 12, color: "var(--text-muted)" }}>
                {[["Average","#7C3AED"],["Highest","#10B981"],["Lowest","#F43F5E"]].map(([k,c]) => (
                  <span key={k} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 8, height: 8, borderRadius: 2, background: c as string }} />{k}
                  </span>
                ))}
              </div>
            </div>
            <div style={{ height: 220 }}>
              <ResponsiveContainer>
                <BarChart data={chartData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }} barCategoryGap="25%">
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="name" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="average" name="Average" fill="#7C3AED" radius={[5,5,0,0]} />
                  <Bar dataKey="highest" name="Highest" fill="#10B981" radius={[5,5,0,0]} />
                  <Bar dataKey="lowest"  name="Lowest"  fill="#F43F5E" radius={[5,5,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Table */}
        {tests.length === 0 ? (
          <div className="card" style={{ padding: 48, textAlign: "center" }}>
            <BookOpen size={36} style={{ color: "var(--text-muted)", margin: "0 auto 12px" }} />
            <div style={{ fontSize: 16, fontWeight: 600, color: "var(--text-secondary)" }}>No assessments yet</div>
            <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 6 }}>Click 'Create Assessment' to add your first test or quiz.</div>
          </div>
        ) : (
          <div className="card animate-fade-up" style={{ opacity: 0, padding: 0, overflow: "hidden" }}>
            <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border-subtle)" }}>
              <div className="section-title">All Assessments</div>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th style={{ paddingLeft: 24 }}>Assessment</th>
                  <th>Type</th>
                  <th>Batch</th>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Avg</th>
                  <th>Highest</th>
                  <th>Lowest</th>
                  <th>Pass Rate</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {tests.map((t, i) => {
                  const passRate = t.total > 0 ? Math.round((t.average / t.total) * 100) : 0;
                  return (
                    <tr key={t.id} className="animate-fade-up" style={{ opacity: 0, animationDelay: `${i * 0.04}s` }}>
                      <td style={{ paddingLeft: 24 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div style={{ width: 8, height: 8, borderRadius: "50%", flexShrink: 0, background: typeColor[t.type] || "#7C3AED", boxShadow: `0 0 6px ${typeColor[t.type]}` }} />
                          <span style={{ fontWeight: 600, color: "white" }}>{t.title}</span>
                        </div>
                      </td>
                      <td><span className={`badge ${typeBadge[t.type]}`}>{t.type}</span></td>
                      <td><span style={{ background: "rgba(124,58,237,0.1)", color: "#A78BFA", padding: "3px 9px", borderRadius: 6, fontSize: 12, fontWeight: 600 }}>{t.batch}</span></td>
                      <td style={{ color: "var(--text-muted)" }}>{t.date}</td>
                      <td style={{ fontWeight: 700 }}>{t.total}</td>
                      <td>
                        <span style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: 16, color: passRate >= 70 ? "#10B981" : passRate >= 55 ? "#F59E0B" : "#F43F5E" }}>{t.average}</span>
                        <span style={{ fontSize: 11, color: "var(--text-muted)" }}>/{t.total}</span>
                      </td>
                      <td style={{ color: "#10B981", fontWeight: 700 }}>{t.highest}</td>
                      <td style={{ color: "#F43F5E", fontWeight: 700 }}>{t.lowest}</td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div className="progress-track" style={{ width: 60 }}>
                            <div style={{ height: "100%", borderRadius: 99, width: `${passRate}%`, background: passRate >= 70 ? "#10B981" : "#F59E0B" }} />
                          </div>
                          <span style={{ fontSize: 12, fontWeight: 700, color: "var(--text-secondary)" }}>{passRate}%</span>
                        </div>
                      </td>
                      <td>
                        <button className="btn btn-ghost btn-icon btn-sm" onClick={() => setDeleteTarget(t)} style={{ color: "var(--accent-rose)" }}>
                          <Trash2 size={13} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

      </main>

      <TestFormModal open={showAdd} onClose={() => setShowAdd(false)} />
      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteTest(deleteTarget.id)}
        title="Delete Assessment"
        message={`Delete "${deleteTarget?.title}"? This action cannot be undone.`}
        confirmLabel="Delete"
      />
    </>
  );
}
