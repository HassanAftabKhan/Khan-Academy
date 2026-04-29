"use client";

import { Bell, Search, Zap } from "lucide-react";
import { notifications } from "@/lib/data";
import { useState } from "react";

interface TopbarProps {
  title?: string;
  subtitle?: string;
}

export default function Topbar({ title, subtitle }: TopbarProps) {
  const [showNotifs, setShowNotifs] = useState(false);
  const unread = notifications.filter((_, i) => i < 3).length;

  return (
    <header className="topbar">
      {/* Left: Page Title */}
      <div style={{ flex: 1 }}>
        {title && (
          <div style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: 18, color: "white" }}>
            {title}
          </div>
        )}
        {subtitle && (
          <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{subtitle}</div>
        )}
      </div>

      {/* Center: Search */}
      <div style={{
        display: "flex", alignItems: "center", gap: 10,
        background: "var(--bg-elevated)", border: "1px solid var(--border-medium)",
        borderRadius: "var(--radius-md)", padding: "8px 14px", width: 280,
      }}>
        <Search size={14} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
        <input
          placeholder="Search students, teachers…"
          style={{
            background: "none", border: "none", outline: "none",
            color: "var(--text-primary)", fontSize: 13, fontFamily: "Inter, sans-serif",
            width: "100%",
          }}
        />
        <span style={{
          fontFamily: "JetBrains Mono, monospace", fontSize: 10,
          color: "var(--text-muted)", background: "var(--bg-card)",
          padding: "2px 6px", borderRadius: 4, border: "1px solid var(--border-subtle)",
          flexShrink: 0,
        }}>⌘K</span>
      </div>

      {/* Right: Actions */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {/* AI Badge */}
        <div style={{
          display: "flex", alignItems: "center", gap: 6,
          background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.25)",
          borderRadius: 99, padding: "6px 12px",
          fontSize: 12, fontWeight: 600, color: "#A78BFA",
        }}>
          <Zap size={12} />
          AI Active
        </div>

        {/* Notifications */}
        <div style={{ position: "relative" }}>
          <button
            className="btn btn-icon btn-ghost"
            onClick={() => setShowNotifs(!showNotifs)}
            style={{ position: "relative" }}
          >
            <Bell size={16} />
            {unread > 0 && (
              <span style={{
                position: "absolute", top: 5, right: 5,
                width: 8, height: 8, background: "var(--accent-rose)",
                borderRadius: "50%", border: "2px solid var(--bg-deep)",
              }} />
            )}
          </button>

          {showNotifs && (
            <div style={{
              position: "absolute", right: 0, top: "calc(100% + 8px)",
              width: 360, background: "var(--bg-elevated)",
              border: "1px solid var(--border-medium)",
              borderRadius: "var(--radius-xl)", padding: 0,
              boxShadow: "0 24px 80px rgba(0,0,0,0.6)", zIndex: 100,
              overflow: "hidden",
            }}>
              <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border-subtle)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: 15 }}>Notifications</span>
                <span className="badge badge-purple">{unread} new</span>
              </div>
              {notifications.map((n, i) => (
                <div key={n.id} style={{
                  padding: "14px 20px",
                  borderBottom: i < notifications.length - 1 ? "1px solid rgba(255,255,255,0.03)" : "none",
                  display: "flex", gap: 12, alignItems: "flex-start",
                  background: i < 2 ? "rgba(124,58,237,0.05)" : "transparent",
                  cursor: "pointer",
                  transition: "background 0.15s",
                }}>
                  <div style={{
                    width: 8, height: 8, borderRadius: "50%", flexShrink: 0, marginTop: 5,
                    background: n.type === "alert" ? "var(--accent-rose)" : n.type === "fee" ? "var(--accent-amber)" : n.type === "test" ? "var(--accent-cyan)" : "var(--text-muted)",
                  }} />
                  <div>
                    <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.4 }}>{n.message}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
