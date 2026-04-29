"use client";

import { useState, useEffect } from "react";
import Modal from "@/components/Modal";
import { useApp, Test } from "@/lib/store";

const BATCHES = ["MDCAT-A", "MDCAT-B", "ECAT-A", "ECAT-B", "Inter-A", "Inter-B", "Matric-A", "Matric-B"];

interface Props {
  open: boolean;
  onClose: () => void;
}

const empty = {
  title: "", batch: "MDCAT-A", type: "Test" as const,
  date: new Date().toISOString().split("T")[0],
  total: 100, average: 0, highest: 0, lowest: 0,
};

export default function TestFormModal({ open, onClose }: Props) {
  const { addTest } = useApp();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) { setForm(empty); setError(""); }
  }, [open]);

  const set = (key: string, value: string | number) =>
    setForm(prev => ({ ...prev, [key]: value }));

  const handleSubmit = () => {
    if (!form.title.trim()) { setError("Assessment title is required."); return; }
    if (form.total <= 0)    { setError("Total marks must be greater than 0."); return; }
    if (form.highest > form.total) { setError("Highest score cannot exceed total marks."); return; }
    if (form.lowest > form.highest) { setError("Lowest score cannot exceed highest score."); return; }
    if (form.average > form.total) { setError("Average cannot exceed total marks."); return; }

    addTest(form);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Create Assessment" subtitle="Add a test, quiz, or assignment" width={540}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>

        <FormRow label="Assessment Title" required>
          <input className="input" placeholder="e.g. Physics Ch5 Quiz" value={form.title} onChange={e => set("title", e.target.value)} />
        </FormRow>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
          <FormRow label="Type">
            <select className="input" value={form.type} onChange={e => set("type", e.target.value as any)}>
              <option value="Test">Test</option>
              <option value="Quiz">Quiz</option>
              <option value="Assignment">Assignment</option>
            </select>
          </FormRow>
          <FormRow label="Batch">
            <select className="input" value={form.batch} onChange={e => set("batch", e.target.value)}>
              {BATCHES.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </FormRow>
          <FormRow label="Date">
            <input className="input" type="date" value={form.date} onChange={e => set("date", e.target.value)} />
          </FormRow>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
          <FormRow label="Total Marks" required>
            <input className="input" type="number" min={1} value={form.total} onChange={e => set("total", parseInt(e.target.value) || 0)} />
          </FormRow>
          <FormRow label="Class Avg">
            <input className="input" type="number" min={0} value={form.average} onChange={e => set("average", parseInt(e.target.value) || 0)} />
          </FormRow>
          <FormRow label="Highest">
            <input className="input" type="number" min={0} value={form.highest} onChange={e => set("highest", parseInt(e.target.value) || 0)} />
          </FormRow>
          <FormRow label="Lowest">
            <input className="input" type="number" min={0} value={form.lowest} onChange={e => set("lowest", parseInt(e.target.value) || 0)} />
          </FormRow>
        </div>

        {error && (
          <div style={{
            padding: "10px 14px", borderRadius: 10,
            background: "rgba(244,63,94,0.1)", border: "1px solid rgba(244,63,94,0.25)",
            fontSize: 13, color: "var(--accent-rose)",
          }}>{error}</div>
        )}

        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", paddingTop: 4 }}>
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit}>Create Assessment</button>
        </div>
      </div>
    </Modal>
  );
}

function FormRow({ label, children, required }: { label: string; children: React.ReactNode; required?: boolean }) {
  return (
    <div>
      <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-muted)", marginBottom: 6 }}>
        {label}{required && <span style={{ color: "var(--accent-rose)", marginLeft: 3 }}>*</span>}
      </label>
      {children}
    </div>
  );
}
