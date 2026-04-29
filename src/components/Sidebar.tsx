"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard, Users, GraduationCap, CalendarCheck, BookOpen,
  BarChart3, Bell, Settings, ChevronLeft, ChevronRight, Brain,
  Award, Wallet, ShieldCheck,
} from "lucide-react";
import { academy } from "@/lib/data";

const navItems = [
  {
    section: "Overview",
    items: [
      { label: "Dashboard",   href: "/dashboard",  icon: LayoutDashboard },
    ],
  },
  {
    section: "Students",
    items: [
      { label: "All Students",  href: "/students",    icon: Users },
      { label: "Attendance",    href: "/attendance",  icon: CalendarCheck },
      { label: "Tests & Quizzes", href: "/tests",     icon: BookOpen },
      { label: "AI Predictions", href: "/ai",         icon: Brain },
    ],
  },
  {
    section: "Teachers",
    items: [
      { label: "All Teachers",  href: "/teachers",   icon: GraduationCap },
      { label: "Leaderboard",   href: "/leaderboard",icon: Award },
      { label: "Salary",        href: "/salary",     icon: Wallet },
    ],
  },
  {
    section: "Admin",
    items: [
      { label: "Reports",       href: "/reports",    icon: BarChart3 },
      { label: "Notifications", href: "/notifications", icon: Bell },
      { label: "Settings",      href: "/settings",   icon: Settings },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      {/* Logo */}
      <div className="sidebar-logo">
        <div style={{
          width: 38, height: 38, borderRadius: 10, flexShrink: 0,
          background: "linear-gradient(135deg, #7C3AED, #06B6D4)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "Outfit, sans-serif", fontWeight: 800, fontSize: 16, color: "white",
        }}>
          {academy.logo}
        </div>
        {!collapsed && (
          <div style={{ overflow: "hidden" }}>
            <div style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: 15, color: "white", lineHeight: 1.2, whiteSpace: "nowrap" }}>
              {academy.name}
            </div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", whiteSpace: "nowrap" }}>
              {academy.location}
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {navItems.map((section) => (
          <div className="nav-section" key={section.section}>
            {!collapsed && (
              <div className="nav-section-label">{section.section}</div>
            )}
            {section.items.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-item ${active ? "active" : ""}`}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon className="nav-icon" />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Collapse Toggle */}
      <div style={{ padding: "12px 10px", borderTop: "1px solid var(--border-subtle)" }}>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="btn btn-ghost btn-icon"
          style={{ width: "100%", justifyContent: collapsed ? "center" : "flex-end" }}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Bottom User */}
      {!collapsed && (
        <div style={{
          padding: "16px 20px",
          borderTop: "1px solid var(--border-subtle)",
          display: "flex", alignItems: "center", gap: 10,
        }}>
          <div className="avatar" style={{ fontSize: 11 }}>
            <ShieldCheck size={16} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "white" }}>Admin User</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Super Admin</div>
          </div>
        </div>
      )}
    </aside>
  );
}
