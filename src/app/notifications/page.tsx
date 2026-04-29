"use client";

import Topbar from "@/components/Topbar";
import { notifications } from "@/lib/data";
import { Bell, AlertTriangle, DollarSign, BookOpen, UserCheck, Cpu, Check } from "lucide-react";

const iconMap: Record<string, any> = {
  alert: AlertTriangle, fee: DollarSign, test: BookOpen, teacher: UserCheck, system: Cpu,
};
const colorMap: Record<string, string> = {
  alert: "#F43F5E", fee: "#F59E0B", test: "#06B6D4", teacher: "#7C3AED", system: "#10B981",
};

const allNotifs = [
  ...notifications,
  { id: 6,  type: "fee",     message: "Usman Khan's fee overdue by 15 days. Second reminder sent.",       time: "2 days ago" },
  { id: 7,  type: "test",    message: "Physics Chapter 5 quiz results: Class avg 76%. Above target.",       time: "2 days ago" },
  { id: 8,  type: "alert",   message: "Sara Iqbal attendance dropped below 75% threshold.",                 time: "3 days ago" },
  { id: 9,  type: "system",  message: "Database backup completed successfully at 03:00 AM.",                time: "3 days ago" },
  { id: 10, type: "teacher", message: "Ms. Rabia Aslam completed 22 classes this month — perfect record.", time: "4 days ago" },
];

export default function NotificationsPage() {
  return (
    <>
      <Topbar title="Notifications" subtitle="System alerts and activity log" />
      <main className="page-body">

        <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h1 className="page-title">Notifications</h1>
            <p className="page-subtitle">Academy-wide alerts and activity feed</p>
          </div>
          <button className="btn btn-secondary"><Check size={14} /> Mark All Read</button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {allNotifs.map((n, i) => {
            const Icon = iconMap[n.type] || Bell;
            const color = colorMap[n.type] || "var(--text-muted)";
            const isNew = i < 3;
            return (
              <div key={n.id} className="card animate-fade-up" style={{
                opacity: 0, animationDelay: `${i * 0.04}s`,
                padding: "16px 20px",
                display: "flex", alignItems: "flex-start", gap: 16,
                borderColor: isNew ? `${color}25` : "var(--border-subtle)",
                background: isNew ? `${color}06` : "var(--bg-card)",
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 12, flexShrink: 0,
                  background: `${color}18`, border: `1px solid ${color}30`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Icon size={18} style={{ color }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, color: "white", lineHeight: 1.5 }}>{n.message}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 6 }}>{n.time}</div>
                </div>
                {isNew && (
                  <div style={{
                    width: 8, height: 8, borderRadius: "50%",
                    background: color, flexShrink: 0, marginTop: 6,
                    boxShadow: `0 0 8px ${color}`,
                  }} />
                )}
              </div>
            );
          })}
        </div>

      </main>
    </>
  );
}
