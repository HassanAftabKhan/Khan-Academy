// ─────────────────────────────────────────────
//  MOCK DATA — Academy Management SaaS
// ─────────────────────────────────────────────

export const academy = {
  name: "Khan Academy",
  location: "Lahore, Pakistan",
  logo: "KA",
  session: "2024–2025",
  currentBatch: "Matric & Inter Batches",
};

// ─── Students ───────────────────────────────
export const students = [
  { id: "S001", name: "Ali Hassan",        avatar: "AH", batch: "MDCAT-A",   grade: "11th", fee: "Paid",    attendance: 92, passProb: 88, scores: [72,78,83,85,88,90], risk: "low" },
  { id: "S002", name: "Fatima Zahra",      avatar: "FZ", batch: "MDCAT-A",   grade: "11th", fee: "Paid",    attendance: 97, passProb: 95, scores: [88,91,94,90,96,97], risk: "none" },
  { id: "S003", name: "Usman Khan",        avatar: "UK", batch: "Matric-B",  grade: "10th", fee: "Pending", attendance: 61, passProb: 42, scores: [40,45,38,50,42,55], risk: "high" },
  { id: "S004", name: "Ayesha Malik",      avatar: "AM", batch: "Inter-B",   grade: "12th", fee: "Paid",    attendance: 85, passProb: 79, scores: [70,72,75,74,78,80], risk: "medium" },
  { id: "S005", name: "Bilal Raza",        avatar: "BR", batch: "ECAT-A",    grade: "12th", fee: "Paid",    attendance: 88, passProb: 81, scores: [75,78,80,82,83,85], risk: "low" },
  { id: "S006", name: "Sara Iqbal",        avatar: "SI", batch: "Matric-A",  grade: "9th",  fee: "Pending", attendance: 73, passProb: 58, scores: [55,60,58,62,65,63], risk: "medium" },
  { id: "S007", name: "Hamza Sheikh",      avatar: "HS", batch: "MDCAT-B",   grade: "11th", fee: "Paid",    attendance: 95, passProb: 91, scores: [84,86,89,90,92,94], risk: "none" },
  { id: "S008", name: "Nadia Butt",        avatar: "NB", batch: "Inter-A",   grade: "11th", fee: "Overdue", attendance: 48, passProb: 25, scores: [30,35,28,40,32,38], risk: "critical" },
  { id: "S009", name: "Zaid Chaudhry",     avatar: "ZC", batch: "ECAT-A",    grade: "12th", fee: "Paid",    attendance: 90, passProb: 84, scores: [78,80,82,85,86,88], risk: "low" },
  { id: "S010", name: "Hina Bajwa",        avatar: "HB", batch: "Matric-B",  grade: "10th", fee: "Paid",    attendance: 82, passProb: 72, scores: [65,68,70,72,74,76], risk: "medium" },
];

// ─── Attendance Log ──────────────────────────
export const attendanceData = [
  { date: "Mon 27 Apr", present: 142, absent: 18, late: 8, total: 168 },
  { date: "Tue 28 Apr", present: 155, absent: 9,  late: 4, total: 168 },
  { date: "Wed 29 Apr", present: 148, absent: 14, late: 6, total: 168 },
  { date: "Thu 30 Apr", present: 160, absent: 5,  late: 3, total: 168 },
  { date: "Fri 01 May", present: 131, absent: 24, late: 13,total: 168 },
];

export const monthlyAttendance = [
  { month: "Oct", rate: 87 }, { month: "Nov", rate: 91 }, { month: "Dec", rate: 78 },
  { month: "Jan", rate: 85 }, { month: "Feb", rate: 89 }, { month: "Mar", rate: 93 },
  { month: "Apr", rate: 88 },
];

// ─── Teachers ────────────────────────────────
export const teachers = [
  { id: "T001", name: "Dr. Kamran Ali",    avatar: "KA", subject: "Physics",   batches: 3, salary: 75000, attendance: 96, rating: 4.8, classesThisMonth: 24, rank: 1, late: 1 },
  { id: "T002", name: "Ms. Sana Nawaz",    avatar: "SN", subject: "Chemistry", batches: 4, salary: 70000, attendance: 92, rating: 4.6, classesThisMonth: 28, rank: 2, late: 3 },
  { id: "T003", name: "Mr. Tariq Mehmood", avatar: "TM", subject: "Maths",     batches: 2, salary: 65000, attendance: 88, rating: 4.4, classesThisMonth: 18, rank: 3, late: 5 },
  { id: "T004", name: "Ms. Rabia Aslam",   avatar: "RA", subject: "Biology",   batches: 3, salary: 68000, attendance: 98, rating: 4.9, classesThisMonth: 22, rank: 1, late: 0 },
  { id: "T005", name: "Mr. Adnan Siddiqui",avatar: "AS", subject: "English",   batches: 2, salary: 55000, attendance: 80, rating: 3.9, classesThisMonth: 16, rank: 4, late: 8 },
  { id: "T006", name: "Dr. Farrukh Lone",  avatar: "FL", subject: "Urdu",      batches: 2, salary: 52000, attendance: 85, rating: 4.1, classesThisMonth: 14, rank: 3, late: 4 },
];

// ─── Tests / Quizzes ─────────────────────────
export const tests = [
  { id: "TT001", title: "Physics Ch3 Quiz",       batch: "MDCAT-A", date: "2025-04-15", total: 50,  average: 38, highest: 49, lowest: 22, type: "Quiz" },
  { id: "TT002", title: "Chemistry Monthly Test", batch: "MDCAT-A", date: "2025-04-20", total: 100, average: 72, highest: 96, lowest: 35, type: "Test" },
  { id: "TT003", title: "Maths Assignment #4",    batch: "ECAT-A",  date: "2025-04-22", total: 30,  average: 22, highest: 30, lowest: 12, type: "Assignment" },
  { id: "TT004", title: "Biology Weekly Quiz",    batch: "MDCAT-B", date: "2025-04-25", total: 25,  average: 19, highest: 25, lowest: 8,  type: "Quiz" },
  { id: "TT005", title: "English Essay Test",     batch: "Inter-A", date: "2025-04-28", total: 50,  average: 34, highest: 47, lowest: 20, type: "Test" },
];

// ─── Dashboard KPIs ──────────────────────────
export const kpiData = {
  totalStudents:  168,
  activeTeachers: 6,
  todayAttendance: 92.3,
  feePending:  285000,
  feeCollected: 1240000,
  totalBatches: 8,
  testsThisMonth: 14,
  passRate: 76,
};

// ─── Revenue Chart ───────────────────────────
export const revenueData = [
  { month: "Oct", collected: 980000,  pending: 120000 },
  { month: "Nov", collected: 1050000, pending: 80000  },
  { month: "Dec", collected: 890000,  pending: 210000 },
  { month: "Jan", collected: 1120000, pending: 95000  },
  { month: "Feb", collected: 1180000, pending: 70000  },
  { month: "Mar", collected: 1250000, pending: 60000  },
  { month: "Apr", collected: 1240000, pending: 285000 },
];

// ─── Pass Prediction Data ─────────────────────
export const passPredictionData = students.map(s => ({
  name: s.name.split(" ")[0],
  probability: s.passProb,
  attendance: s.attendance,
  risk: s.risk,
}));

// ─── Teacher Performance ─────────────────────
export const teacherPerformanceData = teachers.map(t => ({
  name: t.name.split(" ").slice(-1)[0],
  studentAvg: Math.floor(65 + Math.random() * 30),
  attendance: t.attendance,
  classes: t.classesThisMonth,
}));

// ─── Batch Stats ─────────────────────────────
export const batches = [
  { name: "MDCAT-A",  students: 32, teacher: "Dr. Kamran Ali",    passRate: 88, fee: "35,000" },
  { name: "MDCAT-B",  students: 28, teacher: "Ms. Rabia Aslam",   passRate: 82, fee: "35,000" },
  { name: "ECAT-A",   students: 24, teacher: "Mr. Tariq Mehmood", passRate: 79, fee: "30,000" },
  { name: "Inter-A",  students: 35, teacher: "Ms. Sana Nawaz",    passRate: 74, fee: "25,000" },
  { name: "Inter-B",  students: 31, teacher: "Ms. Sana Nawaz",    passRate: 71, fee: "25,000" },
  { name: "Matric-A", students: 40, teacher: "Ms. Rabia Aslam",   passRate: 83, fee: "20,000" },
  { name: "Matric-B", students: 38, teacher: "Dr. Farrukh Lone",  passRate: 69, fee: "20,000" },
];

// ─── Notifications ───────────────────────────
export const notifications = [
  { id: 1, type: "alert",   message: "Nadia Butt — attendance below 50%. Parent alert sent.", time: "2 min ago" },
  { id: 2, type: "fee",     message: "Fee reminder sent to 14 students for May installment.",  time: "1 hr ago" },
  { id: 3, type: "test",    message: "Chemistry Monthly Test results uploaded by Ms. Sana.",   time: "3 hr ago" },
  { id: 4, type: "teacher", message: "Mr. Adnan Siddiqui marked late for 3rd time this week.", time: "5 hr ago" },
  { id: 5, type: "system",  message: "Monthly report for April generated successfully.",        time: "1 day ago" },
];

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
