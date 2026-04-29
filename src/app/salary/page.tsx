"use client";

import Topbar from "@/components/Topbar";
import { teachers } from "@/lib/data";
import { Wallet, Download, CheckCircle, Clock, DollarSign } from "lucide-react";

const salaryStatus = ["Paid", "Paid", "Paid", "Processing", "Paid", "Paid"];

export default function SalaryPage() {
  const totalPayroll = teachers.reduce((a,b) => a + b.salary, 0);

  return (
    <>
      <Topbar title="Salary Management" subtitle="Monthly payroll & performance bonuses" />
      <main className="page-body">

        <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h1 className="page-title">Salary & Payroll</h1>
            <p className="page-subtitle">April 2026 — Monthly cycle</p>
          </div>
          <button className="btn btn-secondary"><Download size={14} /> Export Payslips</button>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 24 }}>
          {[
            { label: "Total Payroll (Apr)",  value: `₨${(totalPayroll/1000).toFixed(0)}K`, icon: Wallet,       color: "#7C3AED" },
            { label: "Paid This Month",      value: `${teachers.filter((_,i) => salaryStatus[i] === "Paid").length}/${teachers.length}`, icon: CheckCircle, color: "#10B981" },
            { label: "Pending",              value: "₨52K",   icon: Clock,       color: "#F59E0B" },
            { label: "Performance Bonuses",  value: "₨25K",   icon: DollarSign,  color: "#D4A853" },
          ].map(stat => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="stat-card animate-fade-up" style={{ opacity: 0 }}>
                <Icon size={18} style={{ color: stat.color, marginBottom: 10 }} />
                <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 28, fontWeight: 800, color: stat.color }}>{stat.value}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Salary Table */}
        <div className="card animate-fade-up" style={{ opacity: 0, padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border-subtle)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div className="section-title">April 2026 Payroll</div>
            <span className="badge badge-success">5/6 Disbursed</span>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ paddingLeft: 24 }}>Teacher</th>
                <th>Subject</th>
                <th>Base Salary</th>
                <th>Performance Bonus</th>
                <th>Deductions</th>
                <th>Net Pay</th>
                <th>Attendance</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map((t, i) => {
                const bonus = t.rating >= 4.5 ? 5000 : t.rating >= 4 ? 2500 : 0;
                const deduction = t.late * 500;
                const net = t.salary + bonus - deduction;
                const status = salaryStatus[i];
                return (
                  <tr key={t.id}>
                    <td style={{ paddingLeft: 24 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div className="avatar">{t.avatar}</div>
                        <div>
                          <div style={{ fontWeight: 600, color: "white" }}>{t.name}</div>
                          <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{t.id}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ color: "var(--accent-cyan)" }}>{t.subject}</td>
                    <td style={{ fontFamily: "JetBrains Mono, monospace", color: "var(--text-secondary)" }}>₨{t.salary.toLocaleString()}</td>
                    <td style={{ fontFamily: "JetBrains Mono, monospace", color: bonus > 0 ? "#10B981" : "var(--text-muted)" }}>
                      {bonus > 0 ? `+₨${bonus.toLocaleString()}` : "—"}
                    </td>
                    <td style={{ fontFamily: "JetBrains Mono, monospace", color: deduction > 0 ? "#F43F5E" : "var(--text-muted)" }}>
                      {deduction > 0 ? `-₨${deduction.toLocaleString()}` : "—"}
                    </td>
                    <td style={{ fontFamily: "JetBrains Mono, monospace", fontWeight: 700, color: "#D4A853", fontSize: 15 }}>
                      ₨{net.toLocaleString()}
                    </td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div className="progress-track" style={{ width: 50 }}>
                          <div style={{
                            height: "100%", borderRadius: 99, width: `${t.attendance}%`,
                            background: t.attendance >= 90 ? "#10B981" : "#F59E0B",
                          }} />
                        </div>
                        <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{t.attendance}%</span>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${status === "Paid" ? "badge-success" : "badge-warning"}`}>{status}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {/* Total Row */}
          <div style={{
            padding: "16px 24px", borderTop: "1px solid var(--border-subtle)",
            display: "flex", justifyContent: "flex-end", gap: 48,
            background: "rgba(212,168,83,0.04)",
          }}>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Total Payroll</div>
              <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 22, fontWeight: 800, color: "#D4A853" }}>
                ₨{(totalPayroll + teachers.reduce((a,b,i) => a + (b.rating >= 4.5 ? 5000 : b.rating >= 4 ? 2500 : 0) - (b.late * 500), 0)).toLocaleString()}
              </div>
            </div>
          </div>
        </div>

      </main>
    </>
  );
}
