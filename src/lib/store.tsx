"use client";

import {
  createContext, useContext, useState, useEffect, useCallback, ReactNode,
} from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface Student {
  id: string;
  name: string;
  avatar: string;
  batch: string;
  grade: string;
  fee: "Paid" | "Pending" | "Overdue";
  attendance: number;
  passProb: number;
  scores: number[];
  risk: "none" | "low" | "medium" | "high" | "critical";
  phone: string;
  parentPhone: string;
  address: string;
  enrolledOn: string;
}

export interface Teacher {
  id: string;
  name: string;
  avatar: string;
  subject: string;
  batches: number;
  salary: number;
  attendance: number;
  rating: number;
  classesThisMonth: number;
  rank: number;
  late: number;
  phone: string;
  email: string;
  qualification: string;
  joinedOn: string;
}

export interface Test {
  id: string;
  title: string;
  batch: string;
  date: string;
  total: number;
  average: number;
  highest: number;
  lowest: number;
  type: "Quiz" | "Test" | "Assignment";
}

// ─── Seed Data ────────────────────────────────────────────────────────────────

const SEED_STUDENTS: Student[] = [
  { id: "S001", name: "Ali Hassan",      avatar: "AH", batch: "MDCAT-A",  grade: "11th", fee: "Paid",    attendance: 92, passProb: 88, scores: [72,78,83,85,88,90], risk: "low",      phone: "+92 300 1111111", parentPhone: "+92 300 2222222", address: "Lahore", enrolledOn: "2024-08-01" },
  { id: "S002", name: "Fatima Zahra",    avatar: "FZ", batch: "MDCAT-A",  grade: "11th", fee: "Paid",    attendance: 97, passProb: 95, scores: [88,91,94,90,96,97], risk: "none",     phone: "+92 300 1111222", parentPhone: "+92 300 2222333", address: "Lahore", enrolledOn: "2024-08-01" },
  { id: "S003", name: "Usman Khan",      avatar: "UK", batch: "Matric-B", grade: "10th", fee: "Pending", attendance: 61, passProb: 42, scores: [40,45,38,50,42,55], risk: "high",     phone: "+92 300 1111333", parentPhone: "+92 300 2222444", address: "Lahore", enrolledOn: "2024-08-15" },
  { id: "S004", name: "Ayesha Malik",    avatar: "AM", batch: "Inter-B",  grade: "12th", fee: "Paid",    attendance: 85, passProb: 79, scores: [70,72,75,74,78,80], risk: "medium",   phone: "+92 300 1111444", parentPhone: "+92 300 2222555", address: "Lahore", enrolledOn: "2024-08-01" },
  { id: "S005", name: "Bilal Raza",      avatar: "BR", batch: "ECAT-A",   grade: "12th", fee: "Paid",    attendance: 88, passProb: 81, scores: [75,78,80,82,83,85], risk: "low",      phone: "+92 300 1111555", parentPhone: "+92 300 2222666", address: "Lahore", enrolledOn: "2024-08-10" },
  { id: "S006", name: "Sara Iqbal",      avatar: "SI", batch: "Matric-A", grade: "9th",  fee: "Pending", attendance: 73, passProb: 58, scores: [55,60,58,62,65,63], risk: "medium",   phone: "+92 300 1111666", parentPhone: "+92 300 2222777", address: "Lahore", enrolledOn: "2024-08-01" },
  { id: "S007", name: "Hamza Sheikh",    avatar: "HS", batch: "MDCAT-B",  grade: "11th", fee: "Paid",    attendance: 95, passProb: 91, scores: [84,86,89,90,92,94], risk: "none",     phone: "+92 300 1111777", parentPhone: "+92 300 2222888", address: "Lahore", enrolledOn: "2024-08-01" },
  { id: "S008", name: "Nadia Butt",      avatar: "NB", batch: "Inter-A",  grade: "11th", fee: "Overdue", attendance: 48, passProb: 25, scores: [30,35,28,40,32,38], risk: "critical", phone: "+92 300 1111888", parentPhone: "+92 300 2222999", address: "Lahore", enrolledOn: "2024-08-01" },
  { id: "S009", name: "Zaid Chaudhry",   avatar: "ZC", batch: "ECAT-A",   grade: "12th", fee: "Paid",    attendance: 90, passProb: 84, scores: [78,80,82,85,86,88], risk: "low",      phone: "+92 300 1111999", parentPhone: "+92 300 2223000", address: "Lahore", enrolledOn: "2024-08-01" },
  { id: "S010", name: "Hina Bajwa",      avatar: "HB", batch: "Matric-B", grade: "10th", fee: "Paid",    attendance: 82, passProb: 72, scores: [65,68,70,72,74,76], risk: "medium",   phone: "+92 300 1112000", parentPhone: "+92 300 2223111", address: "Lahore", enrolledOn: "2024-08-05" },
];

const SEED_TEACHERS: Teacher[] = [
  { id: "T001", name: "Dr. Kamran Ali",     avatar: "KA", subject: "Physics",   batches: 3, salary: 75000, attendance: 96, rating: 4.8, classesThisMonth: 24, rank: 1, late: 1, phone: "+92 300 9001111", email: "kamran@khan.pk",    qualification: "PhD Physics",   joinedOn: "2022-01-15" },
  { id: "T002", name: "Ms. Sana Nawaz",     avatar: "SN", subject: "Chemistry", batches: 4, salary: 70000, attendance: 92, rating: 4.6, classesThisMonth: 28, rank: 2, late: 3, phone: "+92 300 9002222", email: "sana@khan.pk",      qualification: "M.Sc Chemistry",joinedOn: "2021-06-01" },
  { id: "T003", name: "Mr. Tariq Mehmood",  avatar: "TM", subject: "Maths",     batches: 2, salary: 65000, attendance: 88, rating: 4.4, classesThisMonth: 18, rank: 3, late: 5, phone: "+92 300 9003333", email: "tariq@khan.pk",     qualification: "M.Sc Maths",    joinedOn: "2020-03-10" },
  { id: "T004", name: "Ms. Rabia Aslam",    avatar: "RA", subject: "Biology",   batches: 3, salary: 68000, attendance: 98, rating: 4.9, classesThisMonth: 22, rank: 1, late: 0, phone: "+92 300 9004444", email: "rabia@khan.pk",     qualification: "M.Phil Biology",joinedOn: "2019-09-01" },
  { id: "T005", name: "Mr. Adnan Siddiqui", avatar: "AS", subject: "English",   batches: 2, salary: 55000, attendance: 80, rating: 3.9, classesThisMonth: 16, rank: 4, late: 8, phone: "+92 300 9005555", email: "adnan@khan.pk",     qualification: "MA English",    joinedOn: "2023-01-01" },
  { id: "T006", name: "Dr. Farrukh Lone",   avatar: "FL", subject: "Urdu",      batches: 2, salary: 52000, attendance: 85, rating: 4.1, classesThisMonth: 14, rank: 3, late: 4, phone: "+92 300 9006666", email: "farrukh@khan.pk",   qualification: "PhD Urdu",      joinedOn: "2021-02-15" },
];

const SEED_TESTS: Test[] = [
  { id: "TT001", title: "Physics Ch3 Quiz",       batch: "MDCAT-A", date: "2025-04-15", total: 50,  average: 38, highest: 49, lowest: 22, type: "Quiz" },
  { id: "TT002", title: "Chemistry Monthly Test", batch: "MDCAT-A", date: "2025-04-20", total: 100, average: 72, highest: 96, lowest: 35, type: "Test" },
  { id: "TT003", title: "Maths Assignment #4",    batch: "ECAT-A",  date: "2025-04-22", total: 30,  average: 22, highest: 30, lowest: 12, type: "Assignment" },
  { id: "TT004", title: "Biology Weekly Quiz",    batch: "MDCAT-B", date: "2025-04-25", total: 25,  average: 19, highest: 25, lowest: 8,  type: "Quiz" },
  { id: "TT005", title: "English Essay Test",     batch: "Inter-A", date: "2025-04-28", total: 50,  average: 34, highest: 47, lowest: 20, type: "Test" },
];

// ─── Context ──────────────────────────────────────────────────────────────────

interface AppState {
  students: Student[];
  teachers: Teacher[];
  tests: Test[];
  addStudent:    (s: Omit<Student, "id" | "avatar" | "scores" | "passProb" | "risk">) => void;
  updateStudent: (id: string, data: Partial<Student>) => void;
  deleteStudent: (id: string) => void;
  addTeacher:    (t: Omit<Teacher, "id" | "avatar" | "rating" | "classesThisMonth" | "rank">) => void;
  updateTeacher: (id: string, data: Partial<Teacher>) => void;
  deleteTeacher: (id: string) => void;
  addTest:       (t: Omit<Test, "id">) => void;
  deleteTest:    (id: string) => void;
}

const AppContext = createContext<AppState | null>(null);

function initials(name: string): string {
  return name.split(" ").slice(0, 2).map(w => w[0]).join("").toUpperCase();
}

function computeRisk(prob: number): Student["risk"] {
  if (prob >= 85) return "none";
  if (prob >= 70) return "low";
  if (prob >= 55) return "medium";
  if (prob >= 40) return "high";
  return "critical";
}

function computePassProb(attendance: number): number {
  return Math.min(99, Math.max(10, Math.round(attendance * 0.6 + Math.random() * 20 + 10)));
}

function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}

function saveToStorage(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AppProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>(() =>
    loadFromStorage("khan_students", SEED_STUDENTS));
  const [teachers, setTeachers] = useState<Teacher[]>(() =>
    loadFromStorage("khan_teachers", SEED_TEACHERS));
  const [tests, setTests] = useState<Test[]>(() =>
    loadFromStorage("khan_tests", SEED_TESTS));

  // Persist to localStorage on every change
  useEffect(() => { saveToStorage("khan_students", students); }, [students]);
  useEffect(() => { saveToStorage("khan_teachers", teachers); }, [teachers]);
  useEffect(() => { saveToStorage("khan_tests",    tests);    }, [tests]);

  // ── Students ──────────────────────────────────────────────────────────────
  const addStudent = useCallback((data: Omit<Student, "id" | "avatar" | "scores" | "passProb" | "risk">) => {
    const passProb = computePassProb(data.attendance);
    const newStudent: Student = {
      ...data,
      id: `S${String(Date.now()).slice(-6)}`,
      avatar: initials(data.name),
      scores: [],
      passProb,
      risk: computeRisk(passProb),
    };
    setStudents(prev => [newStudent, ...prev]);
  }, []);

  const updateStudent = useCallback((id: string, data: Partial<Student>) => {
    setStudents(prev => prev.map(s => {
      if (s.id !== id) return s;
      const updated = { ...s, ...data };
      if (data.attendance !== undefined) {
        updated.passProb = computePassProb(data.attendance);
        updated.risk = computeRisk(updated.passProb);
      }
      return updated;
    }));
  }, []);

  const deleteStudent = useCallback((id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  }, []);

  // ── Teachers ──────────────────────────────────────────────────────────────
  const addTeacher = useCallback((data: Omit<Teacher, "id" | "avatar" | "rating" | "classesThisMonth" | "rank">) => {
    const newTeacher: Teacher = {
      ...data,
      id: `T${String(Date.now()).slice(-6)}`,
      avatar: initials(data.name),
      rating: 4.0,
      classesThisMonth: 0,
      rank: 1,
    };
    setTeachers(prev => [newTeacher, ...prev]);
  }, []);

  const updateTeacher = useCallback((id: string, data: Partial<Teacher>) => {
    setTeachers(prev => prev.map(t => t.id === id ? { ...t, ...data } : t));
  }, []);

  const deleteTeacher = useCallback((id: string) => {
    setTeachers(prev => prev.filter(t => t.id !== id));
  }, []);

  // ── Tests ─────────────────────────────────────────────────────────────────
  const addTest = useCallback((data: Omit<Test, "id">) => {
    const newTest: Test = {
      ...data,
      id: `TT${String(Date.now()).slice(-6)}`,
    };
    setTests(prev => [newTest, ...prev]);
  }, []);

  const deleteTest = useCallback((id: string) => {
    setTests(prev => prev.filter(t => t.id !== id));
  }, []);

  return (
    <AppContext.Provider value={{
      students, teachers, tests,
      addStudent, updateStudent, deleteStudent,
      addTeacher, updateTeacher, deleteTeacher,
      addTest, deleteTest,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

// ─── Helpers re-exported ──────────────────────────────────────────────────────
export function getRiskColor(risk: string) {
  switch (risk) {
    case "none":     return "var(--status-success)";
    case "low":      return "var(--accent-cyan)";
    case "medium":   return "var(--status-warning)";
    case "high":     return "var(--status-danger)";
    case "critical": return "#FF1744";
    default:         return "var(--text-muted)";
  }
}
export function getRiskBadge(risk: string) {
  switch (risk) {
    case "none":     return "badge-success";
    case "low":      return "badge-info";
    case "medium":   return "badge-warning";
    case "high":     return "badge-danger";
    case "critical": return "badge-danger";
    default:         return "badge-neutral";
  }
}
export function getFeeBadge(fee: string) {
  switch (fee) {
    case "Paid":    return "badge-success";
    case "Pending": return "badge-warning";
    case "Overdue": return "badge-danger";
    default:        return "badge-neutral";
  }
}
