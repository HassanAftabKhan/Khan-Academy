"use client";

import Topbar from "@/components/Topbar";
import { academy } from "@/lib/data";
import { Settings, Building, Bell, Shield, Palette, Globe } from "lucide-react";

const sections = [
  {
    icon: Building, label: "Academy Profile", color: "#7C3AED",
    fields: [
      { label: "Academy Name", value: "Khan Academy", type: "text" },
      { label: "City / Location", value: "Lahore, Pakistan", type: "text" },
      { label: "Academic Session", value: "2024–2025", type: "text" },
      { label: "Contact Email", value: "admin@khanacademy.pk", type: "email" },
      { label: "Phone", value: "+92 300 1234567", type: "tel" },
    ],
  },
  {
    icon: Bell, label: "Notifications & Alerts", color: "#F59E0B",
    fields: [
      { label: "WhatsApp API Key", value: "•••••••••••••••", type: "password" },
      { label: "SMS Gateway", value: "Twilio", type: "text" },
      { label: "Auto-Alert on Absence", value: "Enabled", type: "text" },
      { label: "Fee Reminder Days Before", value: "3", type: "number" },
    ],
  },
  {
    icon: Shield, label: "Security", color: "#10B981",
    fields: [
      { label: "Admin Password", value: "•••••••••", type: "password" },
      { label: "Two-Factor Auth", value: "Enabled", type: "text" },
      { label: "Session Timeout", value: "60 minutes", type: "text" },
    ],
  },
];

export default function SettingsPage() {
  return (
    <>
      <Topbar title="Settings" subtitle="Academy configuration & preferences" />
      <main className="page-body">

        <div className="page-header">
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Configure your academy management platform</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {sections.map((section, si) => {
            const Icon = section.icon;
            return (
              <div key={section.label} className="card animate-fade-up" style={{ opacity: 0, animationDelay: `${si * 0.08}s` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 10,
                    background: `${section.color}15`, border: `1px solid ${section.color}30`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <Icon size={18} style={{ color: section.color }} />
                  </div>
                  <div className="section-title">{section.label}</div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  {section.fields.map(field => (
                    <div key={field.label}>
                      <label style={{ display: "block", fontSize: 12, color: "var(--text-muted)", marginBottom: 6, fontWeight: 500 }}>
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        defaultValue={field.value}
                        className="input"
                      />
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 20, display: "flex", justifyContent: "flex-end" }}>
                  <button className="btn btn-primary btn-sm">Save {section.label}</button>
                </div>
              </div>
            );
          })}
        </div>

      </main>
    </>
  );
}
