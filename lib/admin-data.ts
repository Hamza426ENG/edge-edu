// Admin-facing data model. Complements lib/data.ts by adding organizational
// context — the things a program manager, compliance lead, or nurse educator
// needs in order to run training at scale.

import { courses, type Course, type CourseCategory } from "./data";

export type AdminUser = {
  id: string;
  name: string;
  initials: string;
  role: "Super Admin" | "Program Manager" | "Instructor" | "Auditor";
  email: string;
};

export const currentAdmin: AdminUser = {
  id: "admin-1",
  name: "Hamza Zulfqar",
  initials: "HZ",
  role: "Super Admin",
  email: "hamza.zulfqar@onedge.co",
};

export type Learner = {
  id: string;
  name: string;
  initials: string;
  email: string;
  role: string;
  facility: string;
  department: CourseCategory | "Admin" | "Multi";
  status: "Active" | "On leave" | "Invited" | "Suspended";
  joinedOn: string;
  lastActive: string;
  tint: "violet" | "teal" | "amber" | "rose" | "emerald" | "sky";
  assignedCourseIds: string[];
  // Per-course progress, keyed by course id
  progress: Record<string, LearnerCourseProgress>;
  // Flat overview numbers used in table rows
  hoursLearned: number;
  avgQuizScore: number;
  certificatesEarned: number;
  streak: number;
  complianceRisk: "On track" | "Due soon" | "Overdue";
};

export type LearnerCourseProgress = {
  courseId: string;
  percent: number;
  modulesDone: number;
  modulesTotal: number;
  quizAvg: number;
  startedOn: string;
  completedOn?: string;
  dueOn?: string;
  lastActivity: string;
  status: "Not started" | "In progress" | "Completed" | "Overdue";
};

const facility = (i: number) =>
  [
    "DHR Health — Med/Surg Unit 4",
    "DHR Health — ICU",
    "United Medical Doctors — Cardiology",
    "Knippenberg Medical — Pediatrics",
    "Covenant Care — Hospice",
    "Atlas Pediatrics — Clinic 2",
    "Reminder Media Partners — Telehealth",
  ][i % 7];

const roles = [
  "Registered Nurse",
  "Medical Scribe",
  "Charge Nurse",
  "Clinical Coordinator",
  "Nurse Practitioner",
  "Compliance Analyst",
  "Telehealth Coordinator",
  "Infection Preventionist",
];

const firstNames = [
  "Sami", "Amara", "Jordan", "Priya", "Marcus", "Sofia", "Diana", "Alex",
  "Renée", "Chinwe", "Noah", "Leila", "Hiroshi", "Imani", "Tomás", "Nadia",
  "Kenji", "Fatima", "Liam", "Camille", "Daniyal", "Ayesha", "Owen", "Zara",
];
const lastNames = [
  "Saeed", "Hassan", "Ellis", "Raman", "Chen", "Nakamura", "Whitfield", "Tran",
  "Okonkwo", "Odogwu", "Brenner", "Fahim", "Tanaka", "Wade", "Rojas", "Eleanor",
  "Sato", "Musa", "O'Connor", "Dubois", "Zaidi", "Malik", "Reed", "Khan",
];

function pick<T>(arr: T[], i: number): T {
  return arr[i % arr.length];
}

function initialsFrom(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// Deterministic pseudo-random so server and client render the same output.
function seeded(i: number, salt: number) {
  const v = Math.sin(i * 9301 + salt * 49297) * 233280;
  return v - Math.floor(v);
}

const tints: Learner["tint"][] = ["violet", "teal", "amber", "rose", "emerald", "sky"];
const statuses: Learner["status"][] = ["Active", "Active", "Active", "Active", "On leave", "Invited"];
const departments: Learner["department"][] = [
  "Clinical Skills",
  "Compliance",
  "Patient Care",
  "Documentation",
  "Leadership",
  "Health Tech",
];

function buildLearner(i: number): Learner {
  const name = `${pick(firstNames, i)} ${pick(lastNames, i + 3)}`;
  const roleName = pick(roles, i + 1);
  const dept = pick(departments, i + 2);
  const status = pick(statuses, i);
  const streak = Math.floor(seeded(i, 1) * 28);
  const hoursLearned = Math.floor(seeded(i, 2) * 120 + 4);
  const avgQuizScore = Math.floor(seeded(i, 3) * 35 + 62);
  const certificatesEarned = Math.floor(seeded(i, 4) * 4);

  // Assign 2-4 courses per learner based on seed
  const n = 2 + Math.floor(seeded(i, 5) * 3);
  const assignedCourseIds: string[] = [];
  for (let k = 0; k < n; k++) {
    const cid = courses[(i + k * 2) % courses.length].id;
    if (!assignedCourseIds.includes(cid)) assignedCourseIds.push(cid);
  }

  const progress: Record<string, LearnerCourseProgress> = {};
  let totalPercent = 0;
  assignedCourseIds.forEach((cid, k) => {
    const course = courses.find((c) => c.id === cid)!;
    const percent = Math.floor(seeded(i + k, 6) * 100);
    const done = Math.floor((percent / 100) * course.modules);
    const quizAvg = Math.floor(seeded(i + k, 7) * 30 + 68);
    const daysAgo = Math.floor(seeded(i + k, 8) * 20 + 1);
    const due = Math.floor(seeded(i + k, 9) * 30 - 6); // can be negative = overdue
    const status: LearnerCourseProgress["status"] =
      percent >= 100 ? "Completed" : percent === 0 ? "Not started" : due < 0 ? "Overdue" : "In progress";
    progress[cid] = {
      courseId: cid,
      percent,
      modulesDone: done,
      modulesTotal: course.modules,
      quizAvg,
      startedOn: `Mar ${Math.max(1, 20 - k * 3)}, 2026`,
      completedOn: percent >= 100 ? `Apr ${Math.min(20, 2 + k * 3)}, 2026` : undefined,
      dueOn: due >= 0 ? `Apr ${Math.min(30, 8 + due)}` : `Apr ${Math.max(1, 8 + due)}`,
      lastActivity: `${daysAgo}d ago`,
      status,
    };
    totalPercent += percent;
  });

  const avgProgress = totalPercent / assignedCourseIds.length;
  const overdueCount = Object.values(progress).filter((p) => p.status === "Overdue").length;
  const complianceRisk: Learner["complianceRisk"] =
    overdueCount > 0 ? "Overdue" : avgProgress < 40 ? "Due soon" : "On track";

  return {
    id: `learner-${i + 1}`,
    name,
    initials: initialsFrom(name),
    email: `${name.split(" ")[0].toLowerCase()}.${name.split(" ")[1].toLowerCase().replace("'", "")}@edge.example`,
    role: roleName,
    facility: facility(i),
    department: dept,
    status,
    joinedOn: `Feb ${Math.max(1, 28 - (i % 28))}, 2026`,
    lastActive: status === "Invited" ? "—" : `${Math.floor(seeded(i, 10) * 6) + 1}h ago`,
    tint: tints[i % tints.length],
    assignedCourseIds,
    progress,
    hoursLearned,
    avgQuizScore,
    certificatesEarned,
    streak,
    complianceRisk,
  };
}

export const learners: Learner[] = Array.from({ length: 24 }, (_, i) => buildLearner(i));

export function getLearner(id: string) {
  return learners.find((l) => l.id === id);
}

// ---------------------------------------------------------------------------
// Course analytics — enrollment, completion and feedback per course
// ---------------------------------------------------------------------------

export type CourseAdminStats = {
  courseId: string;
  course: Course;
  enrolled: number;
  active: number;
  completed: number;
  completionRate: number; // 0-100
  avgScore: number;
  satisfaction: number; // 1-5
  newThisWeek: number;
  overdue: number;
  revenueCents?: number;
  status: "Published" | "Draft" | "Archived";
};

export const courseStats: CourseAdminStats[] = courses.map((c, i) => {
  const enrolled = Math.floor(seeded(i, 11) * 240 + 80);
  const completed = Math.floor(enrolled * (0.3 + seeded(i, 12) * 0.55));
  const active = enrolled - completed - Math.floor(seeded(i, 13) * 40);
  return {
    courseId: c.id,
    course: c,
    enrolled,
    active: Math.max(active, 10),
    completed,
    completionRate: Math.round((completed / enrolled) * 100),
    avgScore: Math.round(seeded(i, 14) * 20 + 76),
    satisfaction: Math.round((4 + seeded(i, 15)) * 10) / 10,
    newThisWeek: Math.floor(seeded(i, 16) * 24) + 2,
    overdue: Math.floor(seeded(i, 17) * 12),
    status: i === courses.length - 1 ? "Draft" : "Published",
  };
});

// ---------------------------------------------------------------------------
// Organization-wide metrics shown on the admin overview
// ---------------------------------------------------------------------------

export const orgMetrics = {
  totalLearners: 1284,
  learnersDelta: 68,
  activeThisWeek: 912,
  activeDelta: 41,
  completionRate: 78, // %
  completionDelta: 4,
  avgQuizScore: 86,
  ceuIssued: 3180,
  ceuDelta: 210,
  coursesPublished: courses.filter((_, i) => i < courses.length - 1).length,
  coursesDraft: 1,
  complianceOnTrack: 91, // % of assigned learners on track
  complianceOverdue: 42, // count
  hoursThisWeek: 5820,
};

// Enrollment trend, Jan–Apr 2026, used for the overview chart
export const enrollmentTrend = [
  { month: "Jan", enrollments: 184, completions: 120 },
  { month: "Feb", enrollments: 246, completions: 178 },
  { month: "Mar", enrollments: 312, completions: 238 },
  { month: "Apr", enrollments: 278, completions: 202 },
];

// Weekly active learners (last 7 days)
export const weeklyActive = [
  { d: "Mon", count: 612 },
  { d: "Tue", count: 724 },
  { d: "Wed", count: 698 },
  { d: "Thu", count: 802 },
  { d: "Fri", count: 854 },
  { d: "Sat", count: 321 },
  { d: "Sun", count: 402 },
];

// Department breakdown used on overview + reports
export const departmentBreakdown: { name: CourseCategory; learners: number; completion: number }[] = [
  { name: "Compliance", learners: 412, completion: 84 },
  { name: "Clinical Skills", learners: 368, completion: 76 },
  { name: "Patient Care", learners: 242, completion: 81 },
  { name: "Documentation", learners: 138, completion: 72 },
  { name: "Leadership", learners: 74, completion: 88 },
  { name: "Health Tech", learners: 50, completion: 69 },
];

// ---------------------------------------------------------------------------
// Recent activity feed on the overview dashboard
// ---------------------------------------------------------------------------

export type ActivityEvent = {
  id: string;
  type: "enrolled" | "completed" | "certified" | "failed" | "invited" | "flagged";
  learner: string;
  initials: string;
  tint: Learner["tint"];
  target: string;
  when: string;
};

export const recentActivity: ActivityEvent[] = [
  { id: "a1", type: "completed", learner: "Amara Hassan", initials: "AH", tint: "violet", target: "HIPAA Compliance Fundamentals", when: "4 min ago" },
  { id: "a2", type: "certified", learner: "Marcus Chen", initials: "MC", tint: "amber", target: "Certified Medical Scribe", when: "17 min ago" },
  { id: "a3", type: "enrolled", learner: "Priya Raman", initials: "PR", tint: "rose", target: "Infection Prevention & Control", when: "34 min ago" },
  { id: "a4", type: "failed", learner: "Alex Tran", initials: "AT", tint: "sky", target: "Medication Safety quiz (final)", when: "52 min ago" },
  { id: "a5", type: "flagged", learner: "Jordan Ellis", initials: "JE", tint: "teal", target: "Overdue: HIPAA refresher", when: "1h ago" },
  { id: "a6", type: "invited", learner: "Leila Fahim", initials: "LF", tint: "emerald", target: "Onboarding cohort — Apr", when: "2h ago" },
  { id: "a7", type: "completed", learner: "Sofia Nakamura", initials: "SN", tint: "violet", target: "Patient Communication & De-escalation", when: "3h ago" },
];

// ---------------------------------------------------------------------------
// Assignments — the cohort/due-date layer
// ---------------------------------------------------------------------------

export type Assignment = {
  id: string;
  title: string;
  courseId: string;
  audience: string;
  assignedBy: string;
  dueDate: string;
  startedOn: string;
  learners: number;
  completed: number;
  overdue: number;
  priority: "Required" | "Recommended" | "Optional";
};

export const assignments: Assignment[] = [
  {
    id: "as-1",
    title: "Annual HIPAA recertification — all clinical staff",
    courseId: "hipaa-fundamentals",
    audience: "All clinical staff",
    assignedBy: "Hamza Zulfqar",
    dueDate: "Apr 30, 2026",
    startedOn: "Mar 15, 2026",
    learners: 412,
    completed: 298,
    overdue: 14,
    priority: "Required",
  },
  {
    id: "as-2",
    title: "Medication safety — ICU + Med/Surg",
    courseId: "medication-safety",
    audience: "ICU, Med/Surg Unit 4",
    assignedBy: "Hamza Zulfqar",
    dueDate: "May 15, 2026",
    startedOn: "Apr 01, 2026",
    learners: 96,
    completed: 54,
    overdue: 0,
    priority: "Required",
  },
  {
    id: "as-3",
    title: "PPE refresher — Spring 2026",
    courseId: "infection-control",
    audience: "All clinical staff",
    assignedBy: "Sofia Nakamura",
    dueDate: "Apr 20, 2026",
    startedOn: "Mar 25, 2026",
    learners: 380,
    completed: 320,
    overdue: 22,
    priority: "Required",
  },
  {
    id: "as-4",
    title: "De-escalation training for triage nurses",
    courseId: "patient-communication",
    audience: "Triage, ER",
    assignedBy: "Priya Raman",
    dueDate: "May 30, 2026",
    startedOn: "Apr 05, 2026",
    learners: 68,
    completed: 12,
    overdue: 0,
    priority: "Recommended",
  },
  {
    id: "as-5",
    title: "Epic power-user series — new hires",
    courseId: "ehr-epic",
    audience: "April 2026 cohort",
    assignedBy: "Alex Tran",
    dueDate: "Jun 01, 2026",
    startedOn: "Apr 10, 2026",
    learners: 28,
    completed: 6,
    overdue: 0,
    priority: "Optional",
  },
];

// ---------------------------------------------------------------------------
// Certifications program
// ---------------------------------------------------------------------------

export type CertificationProgram = {
  id: string;
  name: string;
  accreditor: string;
  courseIds: string[];
  ceuTotal: number;
  durationMonths: number;
  enrolled: number;
  issued: number;
  expiringSoon: number;
  status: "Active" | "Draft";
};

export const certificationPrograms: CertificationProgram[] = [
  {
    id: "cp-1",
    name: "HIPAA Privacy & Security Officer",
    accreditor: "ANCC",
    courseIds: ["hipaa-fundamentals"],
    ceuTotal: 2.5,
    durationMonths: 2,
    enrolled: 210,
    issued: 164,
    expiringSoon: 24,
    status: "Active",
  },
  {
    id: "cp-2",
    name: "Medication Administration Certified",
    accreditor: "ANCC",
    courseIds: ["medication-safety", "infection-control"],
    ceuTotal: 5.0,
    durationMonths: 3,
    enrolled: 142,
    issued: 88,
    expiringSoon: 9,
    status: "Active",
  },
  {
    id: "cp-3",
    name: "Certified Medical Scribe Associate",
    accreditor: "AHDPG",
    courseIds: ["clinical-documentation", "ehr-epic"],
    ceuTotal: 0,
    durationMonths: 3,
    enrolled: 98,
    issued: 52,
    expiringSoon: 0,
    status: "Active",
  },
  {
    id: "cp-4",
    name: "Charge Nurse Leadership Track",
    accreditor: "ANCC",
    courseIds: ["nurse-leadership", "patient-communication"],
    ceuTotal: 5.5,
    durationMonths: 4,
    enrolled: 44,
    issued: 18,
    expiringSoon: 2,
    status: "Active",
  },
  {
    id: "cp-5",
    name: "Telehealth Operations Specialist",
    accreditor: "—",
    courseIds: ["telehealth-essentials", "ehr-epic"],
    ceuTotal: 1.5,
    durationMonths: 2,
    enrolled: 32,
    issued: 11,
    expiringSoon: 0,
    status: "Draft",
  },
];

// Utility used across admin views
export function tintBg(tint: Learner["tint"]) {
  switch (tint) {
    case "violet": return "from-brand-400 to-brand-700";
    case "teal": return "from-teal-400 to-teal-700";
    case "amber": return "from-amber-400 to-amber-700";
    case "rose": return "from-rose-400 to-rose-700";
    case "emerald": return "from-emerald-400 to-emerald-700";
    case "sky": return "from-sky-400 to-sky-700";
  }
}
