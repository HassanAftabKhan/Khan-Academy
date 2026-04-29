"use client";

import { useState, useEffect } from "react";
import Modal from "@/components/Modal";
import { useApp, Teacher } from "@/lib/store";

const SUBJECTS = ["Physics", "Chemistry", "Biology", "Maths", "English", "Urdu", "Computer Science", "Pak Studies", "Islamiat"];

interface Props {
  open: boolean;
  onClose: () => void;
  editTeacher?: Teacher | null;
}

const empty = {
  name: "", subject: "Physics", batches: 1,
  salary: 50000, attendance: 90, late: 0,
  phone: "", email: "", qualification: "", joinedOn: new Date().toISOString().split("T")[0],
};

export default function TeacherFormModal({ open, onClose, editTeacher }: Props) {
  const { addTeacher, updateTeacher } = useApp();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editTeacher) {
      setForm({
        name: editTeacher.name,
        subject: editTeacher.subject,
        batches: editTeacher.batches,
        salary: editTeacher.salary,
        attendance: editTeacher.attendance,
        late: editTeacher.late,
        phone: editTeacher.phone,
        email: editTeacher.email,
        qualification: editTeacher.qualification,
        joinedOn: editTeacher.joinedOn,
      });
    } else {
      setForm(empty);
    }
    setError("");
  }, [editTeacher, open]);

  const set = (key: string, value: string | number) =>
    setForm(prev => ({ ...prev, [key]: value }));

  const handleSubmit = () => {
    if (!form.name.trim()) { setError("Teacher name is required."); return; }
    if (!form.phone.trim()) { setError("Phone number is required."); return; }
    if (form.salary < 0)   { setError("Salary must be a positive number."); return; }

    if (editTeacher) {
      updateTeacher(editTeacher.id, form);
    } else {
      addTeacher(form);
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editTeacher ? "Edit Teacher" : "Add New Teacher"}
      subtitle={editTeacher ? `Editing: ${editTeacher.name}` : "Add a faculty member to the academy"}
      width={600}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>

        <FormRow label="Full Name" required>
          <input className="input" placeholder="e.g. Dr. Arif Hassan" value={form.name} onChange={e => set("name", e.target.value)} />
        </FormRow>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <FormRow label="Subject" required>
            <select className="input" value={form.subject} onChange={e => set("subject", e.target.value)}>
              {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </FormRow>
          <FormRow label="Qualification">
            <input className="input" placeholder="e.g. PhD Physics" value={form.qualification} onChange={e => set("qualification", e.target.value)} />
          </FormRow>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <FormRow label="Phone" required>
            <input className="input" placeholder="+92 300 0000000" value={form.phone} onChange={e => set("phone", e.target.value)} />
          </FormRow>
          <FormRow label="Email">
            <input className="input" type="email" placeholder="teacher@academy.pk" value={form.email} onChange={e => set("email", e.target.value)} />
          </FormRow>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
          <FormRow label="Monthly Salary (₨)">
            <input className="input" type="number" value={form.salary} onChange={e => set("salary", parseInt(e.target.value) || 0)} />
          </FormRow>
          <FormRow label="No. of Batches">
            <input className="input" type="number" min={1} max={10} value={form.batches} onChange={e => set("batches", parseInt(e.target.value) || 1)} />
          </FormRow>
          <FormRow label="Late Arrivals">
            <input className="input" type="number" min={0} value={form.late} onChange={e => set("late", parseInt(e.target.value) || 0)} />
          </FormRow>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <FormRow label="Attendance %">
            <input className="input" type="number" min={0} max={100} value={form.attendance} onChange={e => set("attendance", parseInt(e.target.value) || 0)} />
          </FormRow>
          <FormRow label="Joining Date">
            <input className="input" type="date" value={form.joinedOn} onChange={e => set("joinedOn", e.target.value)} />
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
          <button className="btn btn-primary" onClick={handleSubmit}>
            {editTeacher ? "Save Changes" : "Add Teacher"}
          </button>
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
