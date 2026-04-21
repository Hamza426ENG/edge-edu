// Mock data shaped around Edge's real audience: healthcare staffing.
// Replaces generic "Dental Healthcare Complete Bootcamp" placeholders
// and generic tech career paths with a credible healthcare catalog.

export type Course = {
  id: string;
  title: string;
  summary: string;
  instructor: string;
  instructorTitle: string;
  rating: number;
  learners: number;
  durationHours: number;
  modules: number;
  level: "Foundation" | "Intermediate" | "Advanced";
  category: CourseCategory;
  ceuCredits: number;
  accreditor?: string;
  tint: "violet" | "teal" | "amber" | "rose" | "emerald" | "sky";
  glyph: string; // short 1-3 char monogram used in lieu of photography
  updated: string;
  skills: string[];
  outcomes: string[];
  about: string;
  syllabus: SyllabusSection[];
};

export type CourseCategory =
  | "Compliance"
  | "Clinical Skills"
  | "Patient Care"
  | "Documentation"
  | "Leadership"
  | "Health Tech";

export type SyllabusSection = {
  index: number;
  title: string;
  subtitle: string;
  lectures: number;
  minutes: number;
  lessons: { title: string; length: string; type: "video" | "quiz" | "reading" }[];
};

export const categories: CourseCategory[] = [
  "Compliance",
  "Clinical Skills",
  "Patient Care",
  "Documentation",
  "Leadership",
  "Health Tech",
];

export const courses: Course[] = [
  {
    id: "hipaa-fundamentals",
    title: "HIPAA Compliance Fundamentals",
    summary:
      "Master the Privacy, Security, and Breach Notification Rules that protect patient health information.",
    instructor: "Dr. Amira Hassan",
    instructorTitle: "Director of Compliance, Edge Health",
    rating: 4.9,
    learners: 18400,
    durationHours: 8,
    modules: 12,
    level: "Foundation",
    category: "Compliance",
    ceuCredits: 2.5,
    accreditor: "ANCC",
    tint: "violet",
    glyph: "HC",
    updated: "Mar 2026",
    skills: [
      "Privacy Rule",
      "Security Rule",
      "Breach Notification",
      "PHI Handling",
      "Incident Response",
      "Business Associate Agreements",
      "Risk Assessment",
      "Patient Rights",
    ],
    outcomes: [
      "Identify PHI and apply minimum-necessary standards in everyday work",
      "Respond correctly to a suspected breach within the 60-day window",
      "Conduct a defensible HIPAA risk assessment",
      "Understand patient rights for access, amendment, and accounting",
      "Evaluate Business Associate Agreements for compliance gaps",
      "Document training, sanctions, and safeguards for audits",
    ],
    about:
      "HIPAA violations cost US healthcare organizations over $2B in penalties between 2019 and 2024. Most breaches trace back to a handful of preventable mistakes — improper PHI disclosure, unsecured devices, weak access controls. This course walks through the rules, then the real-world decisions staff face every day: what to share in a family call, how to handle a lost tablet, when a note in the break room becomes a reportable incident. Built with compliance officers at DHR Health and United Medical Doctors.",
    syllabus: [
      {
        index: 1,
        title: "Why HIPAA exists",
        subtitle: "Context & framework",
        lectures: 4,
        minutes: 42,
        lessons: [
          { title: "A short history of patient privacy", length: "8 min", type: "video" },
          { title: "The three rules at a glance", length: "12 min", type: "video" },
          { title: "What counts as PHI (and what doesn't)", length: "14 min", type: "video" },
          { title: "Module quiz", length: "8 min", type: "quiz" },
        ],
      },
      {
        index: 2,
        title: "The Privacy Rule",
        subtitle: "Use, disclosure, and patient rights",
        lectures: 5,
        minutes: 58,
        lessons: [
          { title: "Permitted uses and disclosures", length: "14 min", type: "video" },
          { title: "Minimum necessary in practice", length: "11 min", type: "video" },
          { title: "Patient rights: access, amendment, accounting", length: "13 min", type: "video" },
          { title: "Authorizations vs. consents", length: "10 min", type: "reading" },
          { title: "Module quiz", length: "10 min", type: "quiz" },
        ],
      },
      {
        index: 3,
        title: "The Security Rule",
        subtitle: "Safeguards & risk assessment",
        lectures: 6,
        minutes: 72,
        lessons: [
          { title: "Administrative safeguards", length: "14 min", type: "video" },
          { title: "Physical safeguards", length: "10 min", type: "video" },
          { title: "Technical safeguards", length: "18 min", type: "video" },
          { title: "Running a risk assessment", length: "16 min", type: "reading" },
          { title: "Encryption, access, audit logs", length: "14 min", type: "video" },
        ],
      },
      {
        index: 4,
        title: "Breach response",
        subtitle: "When things go wrong",
        lectures: 4,
        minutes: 52,
        lessons: [
          { title: "What counts as a breach", length: "11 min", type: "video" },
          { title: "The 60-day clock", length: "12 min", type: "video" },
          { title: "Notification to patients, HHS, and media", length: "14 min", type: "video" },
          { title: "Final case study & exam", length: "15 min", type: "quiz" },
        ],
      },
    ],
  },
  {
    id: "medication-safety",
    title: "Medication Administration & Safety",
    summary:
      "The five rights, high-alert medications, and how to catch errors before they reach the patient.",
    instructor: "Renée Okonkwo, RN, MSN",
    instructorTitle: "Clinical Educator, DHR Health",
    rating: 4.8,
    learners: 12300,
    durationHours: 10,
    modules: 14,
    level: "Intermediate",
    category: "Clinical Skills",
    ceuCredits: 3.0,
    accreditor: "ANCC",
    tint: "teal",
    glyph: "Rx",
    updated: "Feb 2026",
    skills: [
      "Five Rights",
      "High-Alert Meds",
      "IV Calculations",
      "Error Reporting",
      "Patient ID",
      "Insulin Safety",
      "Anticoagulants",
      "Documentation",
    ],
    outcomes: [
      "Apply the five rights consistently in high-volume units",
      "Calculate IV drip rates and unit conversions under time pressure",
      "Recognize look-alike / sound-alike medication hazards",
      "Report near-misses without fear of punitive response",
      "Handle insulin, opioids, and anticoagulants with protocol-level rigor",
    ],
    about:
      "Medication errors remain one of the most common preventable harms in US healthcare. This course is built from real incident reports — the misreads, the interruption cascades, the handoff gaps — and gives frontline staff practical defenses. Heavy on simulation, light on jargon.",
    syllabus: [
      {
        index: 1,
        title: "The five rights, revisited",
        subtitle: "What they catch, what they miss",
        lectures: 4,
        minutes: 38,
        lessons: [
          { title: "Right patient, every time", length: "9 min", type: "video" },
          { title: "Right drug, right dose", length: "12 min", type: "video" },
          { title: "Why the five rights aren't enough", length: "12 min", type: "video" },
          { title: "Module quiz", length: "5 min", type: "quiz" },
        ],
      },
    ],
  },
  {
    id: "clinical-documentation",
    title: "Clinical Documentation for Scribes",
    summary:
      "Capture the visit accurately the first time. SOAP, HPI, assessment & plan — without slowing the clinician down.",
    instructor: "Marcus Chen",
    instructorTitle: "Lead Scribe Trainer, Edge Health",
    rating: 4.7,
    learners: 9600,
    durationHours: 12,
    modules: 16,
    level: "Foundation",
    category: "Documentation",
    ceuCredits: 0,
    tint: "amber",
    glyph: "Sc",
    updated: "Mar 2026",
    skills: ["SOAP notes", "HPI", "ROS", "Assessment & plan", "ICD-10 basics", "E/M coding", "EHR shortcuts"],
    outcomes: [
      "Produce a complete SOAP note in under 3 minutes per encounter",
      "Capture an accurate HPI without leading the provider",
      "Avoid the top 10 documentation errors that trigger denials",
      "Navigate Epic and Cerner hotkeys like a power user",
    ],
    about:
      "Strong documentation changes everything downstream — billing, care continuity, legal defensibility. This course turns new scribes into confident contributors within two weeks.",
    syllabus: [],
  },
  {
    id: "patient-communication",
    title: "Patient Communication & De-escalation",
    summary:
      "Handle difficult conversations, anxious families, and agitated patients with calm, evidence-based techniques.",
    instructor: "Dr. Priya Raman",
    instructorTitle: "Behavioral Health Consultant",
    rating: 4.9,
    learners: 15200,
    durationHours: 6,
    modules: 10,
    level: "Foundation",
    category: "Patient Care",
    ceuCredits: 2.0,
    accreditor: "APA",
    tint: "rose",
    glyph: "Pt",
    updated: "Jan 2026",
    skills: ["Active listening", "De-escalation", "Difficult news", "Family dynamics", "Cultural humility"],
    outcomes: [
      "Recognize escalation signals before they become crises",
      "Deliver difficult news with clarity and compassion",
      "Navigate family disagreements during treatment decisions",
      "Apply trauma-informed techniques in daily interactions",
    ],
    about:
      "Communication is the one skill that shows up in every patient complaint and every thank-you letter. Evidence-based, practical, role-play heavy.",
    syllabus: [],
  },
  {
    id: "telehealth-essentials",
    title: "Telehealth Essentials for Clinical Staff",
    summary:
      "Virtual visits done well — setup, presence, documentation, and when to bring the patient back in.",
    instructor: "Dr. Jordan Ellis",
    instructorTitle: "Telehealth Director, Reminder Media Partners",
    rating: 4.7,
    learners: 7800,
    durationHours: 5,
    modules: 8,
    level: "Foundation",
    category: "Health Tech",
    ceuCredits: 1.5,
    tint: "sky",
    glyph: "Tv",
    updated: "Feb 2026",
    skills: ["Virtual presence", "Platform basics", "Billing codes", "Escalation"],
    outcomes: [
      "Conduct a clean virtual intake in under 5 minutes",
      "Recognize visit types that need in-person follow-up",
      "Bill telehealth encounters correctly",
    ],
    about: "Telehealth is staying. This course covers what every clinical staff member needs to handle virtual visits with confidence.",
    syllabus: [],
  },
  {
    id: "infection-control",
    title: "Infection Prevention & Control",
    summary:
      "Standard, contact, droplet, and airborne precautions — and how outbreaks start when staff get tired.",
    instructor: "Dr. Sofia Nakamura",
    instructorTitle: "Infection Preventionist, CDC-certified",
    rating: 4.8,
    learners: 14500,
    durationHours: 4,
    modules: 8,
    level: "Foundation",
    category: "Clinical Skills",
    ceuCredits: 2.0,
    accreditor: "ANCC",
    tint: "emerald",
    glyph: "IC",
    updated: "Mar 2026",
    skills: ["PPE", "Hand hygiene", "Isolation", "Outbreak response", "Surveillance"],
    outcomes: [
      "Select and don/doff PPE correctly for any precaution level",
      "Recognize outbreak patterns in your unit",
      "Report surveillance data accurately",
    ],
    about: "Refreshed annually with CDC guidance. Required annual refresher at most Edge partner facilities.",
    syllabus: [],
  },
  {
    id: "nurse-leadership",
    title: "Charge Nurse Leadership Essentials",
    summary: "Make the shift run — assignments, escalations, staff conflict, and the things no one teaches.",
    instructor: "Diana Whitfield, DNP",
    instructorTitle: "Nursing Director, Knippenberg Medical",
    rating: 4.8,
    learners: 5400,
    durationHours: 9,
    modules: 12,
    level: "Intermediate",
    category: "Leadership",
    ceuCredits: 3.5,
    accreditor: "ANCC",
    tint: "violet",
    glyph: "Cn",
    updated: "Feb 2026",
    skills: ["Assignments", "Escalation", "Conflict", "Coaching", "Staffing ratios"],
    outcomes: [
      "Make assignments that match staff strength to patient acuity",
      "Handle interpersonal conflict without escalating it",
      "Coach new grads without doing their work for them",
    ],
    about: "The course you wish you had before your first charge shift.",
    syllabus: [],
  },
  {
    id: "ehr-epic",
    title: "Epic EHR Power User",
    summary: "Keyboard-first Epic. Smart phrases, documentation shortcuts, and the workflows that save an hour a day.",
    instructor: "Alex Tran",
    instructorTitle: "Epic Certified Trainer",
    rating: 4.6,
    learners: 8200,
    durationHours: 7,
    modules: 14,
    level: "Intermediate",
    category: "Health Tech",
    ceuCredits: 0,
    tint: "sky",
    glyph: "Ep",
    updated: "Jan 2026",
    skills: ["SmartPhrases", "SmartLists", "Dot phrases", "Chart navigation", "Results review"],
    outcomes: [
      "Chart at the speed of thought with SmartPhrases",
      "Navigate any patient chart in under 15 seconds",
      "Reduce pajama-time documentation by 40%",
    ],
    about: "Practical shortcuts, not feature tours.",
    syllabus: [],
  },
];

// Career paths aligned to real healthcare roles — replacing the generic
// Full-Stack Developer / Data Scientist / UX Designer / Cloud Architect
// cards from the original Figma.
export type CareerPath = {
  id: string;
  title: string;
  summary: string;
  courses: number;
  months: number;
  tint: "violet" | "teal" | "amber" | "rose" | "emerald" | "sky";
  glyph: string;
};

export const careerPaths: CareerPath[] = [
  {
    id: "rn-specialist",
    title: "RN Compliance Specialist",
    summary: "HIPAA, Joint Commission, and infection control for registered nurses moving into compliance roles.",
    courses: 10,
    months: 4,
    tint: "violet",
    glyph: "RN",
  },
  {
    id: "medical-scribe",
    title: "Certified Medical Scribe",
    summary: "Documentation, ICD-10, and EHR fluency. Path to AHDPG certification.",
    courses: 8,
    months: 3,
    tint: "amber",
    glyph: "Sc",
  },
  {
    id: "telehealth-coordinator",
    title: "Telehealth Coordinator",
    summary: "Virtual care operations — workflow design, platform admin, and billing.",
    courses: 7,
    months: 3,
    tint: "sky",
    glyph: "Tl",
  },
  {
    id: "clinical-leader",
    title: "Clinical Team Leader",
    summary: "From senior clinician to charge nurse or team lead. Leadership, coaching, and scheduling.",
    courses: 9,
    months: 4,
    tint: "teal",
    glyph: "Cl",
  },
];

// Real Edge clients referenced in the sign-up flow — used everywhere
// social proof appears, instead of FAANG logos the company doesn't train.
export const clients = [
  { name: "DHR Health", short: "DHR" },
  { name: "Reminder Media", short: "Reminder" },
  { name: "Knippenberg Medical", short: "Knippenberg" },
  { name: "United Medical Doctors", short: "United MD" },
  { name: "Covenant Care", short: "Covenant" },
  { name: "Atlas Pediatrics", short: "Atlas" },
];

// Compliance posture — swapped in place of the Google/Microsoft/etc trust bar.
// Healthcare B2B buyers look for these badges first.
export const compliance = [
  { name: "HIPAA", note: "Privacy & security" },
  { name: "SOC 2 Type II", note: "Audited annually" },
  { name: "ISO 27001", note: "Info security" },
  { name: "HITRUST r2", note: "In progress" },
];

// The logged-in learner powering the dashboard and continue-learning strip.
export const currentUser = {
  name: "Sami Saeed",
  firstName: "Sami",
  role: "Registered Nurse",
  facility: "DHR Health — Med/Surg Unit 4",
  joinedOn: "Mar 15, 2026",
  initials: "SS",
  streak: 8,
  coursesEnrolled: 3,
  hoursLearned: 28,
  avgQuizScore: 84,
  certificates: 2,
  nextBadge: "Culture Champion",
  enrolled: [
    {
      courseId: "hipaa-fundamentals",
      progress: 25,
      modulesDone: 3,
      modulesTotal: 12,
      nextModule: "The Security Rule — Administrative safeguards",
      nextLength: "14 min",
    },
    {
      courseId: "medication-safety",
      progress: 70,
      modulesDone: 10,
      modulesTotal: 14,
      nextModule: "High-alert medications — Insulin & anticoagulants",
      nextLength: "18 min",
    },
    {
      courseId: "patient-communication",
      progress: 85,
      modulesDone: 8,
      modulesTotal: 10,
      nextModule: "Final capstone: family meeting simulation",
      nextLength: "25 min",
    },
  ],
  todaysPriorities: [
    { id: 1, title: "Complete Tools Setup module", tag: "Required", due: "Today" },
    { id: 2, title: "Take Security Awareness quiz", tag: "Quiz", due: "Today" },
    { id: 3, title: "Review team meeting notes", tag: "Optional", due: "Tomorrow" },
  ],
  milestones: [
    { glyph: "1st", title: "First week done", desc: "Completed 5 modules in your first week at Edge" },
    { glyph: "Sh", title: "Safety certified", desc: "Passed Edge Safety Training with 92%" },
    { glyph: "Fr", title: "7-day streak", desc: "Learning every day — you're building great habits" },
    { glyph: "Nx", title: "Next: Culture Champion", desc: "Complete Company Culture to unlock this badge" },
  ],
  deadlines: [
    { date: "Apr 8", title: "Edge Compliance Training", tag: "Required", urgent: true },
    { date: "Apr 12", title: "IT Security Quiz", tag: "Quiz" },
    { date: "Apr 15", title: "Annual PPE refresher", tag: "Clinical" },
    { date: "Apr 20", title: "30-day review with manager", tag: "Meeting" },
  ],
  profile: [
    { label: "Best learning time", value: "9–11 AM" },
    { label: "Quiz accuracy", value: "92%" },
    { label: "Avg session", value: "52 min" },
    { label: "Est. onboarding completion", value: "Apr 10" },
    { label: "Strongest topic", value: "Patient safety" },
  ],
};

// Helper
export function getCourse(id: string) {
  return courses.find((c) => c.id === id);
}
