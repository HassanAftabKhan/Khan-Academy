"use client";

import { useState, useEffect } from "react";
import Modal from "@/components/Modal";
import { useApp, Student } from "@/lib/store";

const BATCHES = ["MDCAT-A", "MDCAT-B", "ECAT-A", "ECAT-B", "Inter-A", "Inter-B", "Matric-A", "Matric-B"];
const GRADES  = ["9th", "10th", "11th", "12th"];

interface Props {
  open: boolean;
  onClose: () => void;
  editStudent?: Student | null;
}

const empty = {
  name: "", batch: "MDCAT-A", grade: "11th",
  fee: "Paid" as const, attendance: 85,
  phone: "", parentPhone: "", address: "",
  enrolledOn: new Date().toISOString().split("T")[0],
};

export default function StudentFormModal({ open, onClose, editStudent }: Props) {
  const { addStudent, updateStudent } = useApp();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editStudent) {
      setForm({
        name: editStudent.name,
        batch: editStudent.batch,
        grade: editStudent.grade,
        fee: editStudent.fee,
        attendance: editStudent.attendance,
        phone: editStudent.phone,
        parentPhone: editStudent.parentPhone,
        address: editStudent.address,
        enrolledOn: editStudent.enrolledOn,
      });
    } else {
      setForm(empty);
    }
    setError("");
  }, [editStudent, open]);

  const set = (key: string, value: string | number) =>
    setForm(prev => ({ ...prev, [key]: value }));

  const handleSubmit = () => {
    if (!form.name.trim()) { setError("Student name is required."); return; }
    if (!form.phone.trim()) { setError("Phone number is required."); return; }
    if (form.attendance < 0 || form.attendance > 100) { setError("Attendance must be 0–100."); return; }

    if (editStudent) {
      updateStudent(editStudent.id, form);
    } else {
      addStudent(form);
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editStudent ? "Edit Student" : "Enroll New Student"}
      subtitle={editStudent ? `Editing: ${editStudent.name}` : "Add a student to the academy"}
      width={600}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>

        {/* Row 1 */}
        <FormRow label="Full Name" required>
          <input className="input" placeholder="e.g. Muhammad Ahmed" value={form.name} onChange={e => set("name", e.target.value)} />
        </FormRow>

        {/* Row 2 */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <FormRow label="Batch">
            <select className="input" value={form.batch} onChange={e => set("batch", e.target.value)}>
              {BATCHES.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </FormRow>
          <FormRow label="Grade / Class">
            <select className="input" value={form.grade} onChange={e => set("grade", e.target.value)}>
              {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </FormRow>
        </div>

        {/* Row 3 */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <FormRow label="Student Phone" required>
            <input className="input" placeholder="+92 300 0000000" value={form.phone} onChange={e => set("phone", e.target.value)} />
          </FormRow>
          <FormRow label="Parent/Guardian Phone">
            <input className="input" placeholder="+92 300 0000000" value={form.parentPhone} onChange={e => set("parentPhone", e.target.value)} />
          </FormRow>
        </div>

        {/* Row 4 */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <FormRow label="Attendance %">
            <input
              className="input" type="number" min={0} max={100}
              value={form.attendance}
              onChange={e => set("attendance", parseInt(e.target.value) || 0)}
            />
          </FormRow>
          <FormRow label="Fee Status">
            <select className="input" value={form.fee} onChange={e => set("fee", e.target.value as any)}>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
              <option value="Overdue">Overdue</option>
            </select>
          </FormRow>
        </div>

        {/* Row 5 */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <FormRow label="Address">
            <input className="input" placeholder="City / Area" value={form.address} onChange={e => set("address", e.target.value)} />
          </FormRow>
          <FormRow label="Enrollment Date">
            <input className="input" type="date" value={form.enrolledOn} onChange={e => set("enrolledOn", e.target.value)} />
          </FormRow>
        </div>

        {/* AI Note */}
        <div style={{
          padding: "10px 14px", borderRadius: 10,
          background: "rgba(124,58,237,0.07)", border: "1px solid rgba(124,58,237,0.2)",
          fontSize: 12, color: "var(--text-muted)",
        }}>
          ⚡ Pass probability & risk level will be <strong style={{ color: "#A78BFA" }}>auto-calculated by AI</strong> based on attendance.
        </div>

        {/* Error */}
        {error && (
          <div style={{
            padding: "10px 14px", borderRadius: 10,
            background: "rgba(244,63,94,0.1)", border: "1px solid rgba(244,63,94,0.25)",
            fontSize: 13, color: "var(--accent-rose)",
          }}>{error}</div>
        )}

        {/* Actions */}
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", paddingTop: 4 }}>
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            {editStudent ? "Save Changes" : "Enroll Student"}
          </button>
        </div>
      </div>
    </Modal>
  );
}

// ─── Small helper ─────────────────────────────────────────────────────────────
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
