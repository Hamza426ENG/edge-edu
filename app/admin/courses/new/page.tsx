"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Plus,
  Trash2,
  GripVertical,
  FileText,
  Video,
  CircleCheck,
  Save,
  Eye,
  Sparkles,
} from "lucide-react";
import { PageHeader } from "@/components/admin/Widgets";
import { Badge } from "@/components/ui/Badge";
import { categories } from "@/lib/data";

type LessonType = "video" | "reading" | "quiz";
type Lesson = { id: string; title: string; type: LessonType; length: string };
type Module = { id: string; title: string; subtitle: string; lessons: Lesson[] };

const emptyLesson = (): Lesson => ({ id: cryptoId(), title: "", type: "video", length: "10 min" });
const emptyModule = (idx: number): Module => ({
  id: cryptoId(),
  title: `Module ${idx}`,
  subtitle: "",
  lessons: [emptyLesson()],
});

function cryptoId() {
  return Math.random().toString(36).slice(2, 10);
}

export default function NewCoursePage() {
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [category, setCategory] = useState<string>(categories[0]);
  const [level, setLevel] = useState<"Foundation" | "Intermediate" | "Advanced">("Foundation");
  const [ceu, setCeu] = useState<number>(0);
  const [accreditor, setAccreditor] = useState("ANCC");
  const [duration, setDuration] = useState<number>(6);
  const [instructor, setInstructor] = useState("");
  const [instructorTitle, setInstructorTitle] = useState("");
  const [modules, setModules] = useState<Module[]>([emptyModule(1), emptyModule(2)]);
  const [autoAssign, setAutoAssign] = useState(false);

  const totalLessons = modules.reduce((s, m) => s + m.lessons.length, 0);

  return (
    <div className="p-6 lg:p-8 max-w-[1280px] w-full mx-auto">
      <Link href="/admin/courses" className="inline-flex items-center gap-1 text-xs font-bold text-ink-500 hover:text-ink-800 mb-4">
        <ArrowLeft size={12} />
        Back to courses
      </Link>

      <PageHeader
        title="Create a course"
        subtitle="Draft a new course, add modules and lessons, and preview it before publishing."
        actions={
          <>
            <button className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-ink-200 bg-white text-sm font-semibold text-ink-800 hover:border-ink-300 transition">
              <Eye size={14} />
              Preview
            </button>
            <button className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-ink-200 bg-white text-sm font-semibold text-ink-800 hover:border-ink-300 transition">
              <Save size={14} />
              Save draft
            </button>
            <button className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-brand-700 text-white text-sm font-semibold shadow-glow hover:bg-brand-800 transition">
              Publish course
            </button>
          </>
        }
      />

      <div className="grid lg:grid-cols-[1fr_340px] gap-6">
        {/* Left column */}
        <div className="space-y-6 min-w-0">
          {/* Basics */}
          <Section title="Basics" subtitle="The core details learners see in the catalog.">
            <div className="grid gap-4">
              <Field label="Course title" required>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Advanced Wound Care for Staff RNs"
                  className="w-full h-11 px-3 rounded-xl border border-ink-200 bg-white text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
                />
              </Field>

              <Field label="Summary" required hint="1-2 sentences. Shown on cards and in search.">
                <textarea
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="What will learners be able to do after this course?"
                  rows={3}
                  className="w-full px-3 py-2.5 rounded-xl border border-ink-200 bg-white text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 resize-none"
                />
              </Field>

              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Category">
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl border border-ink-200 bg-white text-sm outline-none focus:border-brand-500"
                  >
                    {categories.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Level">
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value as "Foundation" | "Intermediate" | "Advanced")}
                    className="w-full h-11 px-3 rounded-xl border border-ink-200 bg-white text-sm outline-none focus:border-brand-500"
                  >
                    <option>Foundation</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </Field>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <Field label="Duration (hours)">
                  <input
                    type="number"
                    min={1}
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value))}
                    className="w-full h-11 px-3 rounded-xl border border-ink-200 bg-white text-sm outline-none focus:border-brand-500"
                  />
                </Field>
                <Field label="CEU credits">
                  <input
                    type="number"
                    min={0}
                    step={0.5}
                    value={ceu}
                    onChange={(e) => setCeu(Number(e.target.value))}
                    className="w-full h-11 px-3 rounded-xl border border-ink-200 bg-white text-sm outline-none focus:border-brand-500"
                  />
                </Field>
                <Field label="Accreditor" hint="Leave blank if none.">
                  <input
                    value={accreditor}
                    onChange={(e) => setAccreditor(e.target.value)}
                    placeholder="ANCC, AHDPG, APA…"
                    className="w-full h-11 px-3 rounded-xl border border-ink-200 bg-white text-sm outline-none focus:border-brand-500"
                  />
                </Field>
              </div>
            </div>
          </Section>

          {/* Instructor */}
          <Section title="Instructor" subtitle="Shown on the course page.">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Name">
                <input
                  value={instructor}
                  onChange={(e) => setInstructor(e.target.value)}
                  placeholder="Dr. Amira Hassan"
                  className="w-full h-11 px-3 rounded-xl border border-ink-200 bg-white text-sm outline-none focus:border-brand-500"
                />
              </Field>
              <Field label="Title">
                <input
                  value={instructorTitle}
                  onChange={(e) => setInstructorTitle(e.target.value)}
                  placeholder="Director of Compliance, Edge Health"
                  className="w-full h-11 px-3 rounded-xl border border-ink-200 bg-white text-sm outline-none focus:border-brand-500"
                />
              </Field>
            </div>
          </Section>

          {/* Curriculum builder */}
          <Section
            title="Curriculum"
            subtitle={`${modules.length} modules · ${totalLessons} lessons`}
            action={
              <button
                onClick={() => setModules([...modules, emptyModule(modules.length + 1)])}
                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-ink-200 bg-white text-xs font-semibold text-ink-800 hover:border-ink-300 transition"
              >
                <Plus size={13} strokeWidth={2.5} />
                Add module
              </button>
            }
          >
            <div className="space-y-3">
              {modules.map((m, mi) => (
                <div key={m.id} className="rounded-xl border border-ink-200 bg-white overflow-hidden">
                  <div className="flex items-center gap-3 p-3 bg-ink-50/60 border-b border-ink-100">
                    <GripVertical size={14} className="text-ink-400 shrink-0" />
                    <span className="text-[10px] font-bold uppercase tracking-wide text-ink-500 shrink-0">
                      Module {mi + 1}
                    </span>
                    <input
                      value={m.title}
                      onChange={(e) => updateModule(m.id, { title: e.target.value })}
                      placeholder="Module title"
                      className="flex-1 min-w-0 h-9 px-2 rounded-lg border border-transparent bg-transparent text-sm font-semibold outline-none focus:bg-white focus:border-ink-200"
                    />
                    <input
                      value={m.subtitle}
                      onChange={(e) => updateModule(m.id, { subtitle: e.target.value })}
                      placeholder="Subtitle (optional)"
                      className="flex-1 min-w-0 h-9 px-2 rounded-lg border border-transparent bg-transparent text-sm text-ink-600 outline-none focus:bg-white focus:border-ink-200"
                    />
                    <button
                      onClick={() => setModules(modules.filter((x) => x.id !== m.id))}
                      className="h-9 w-9 rounded-lg text-ink-500 hover:text-danger-700 hover:bg-danger-50 flex items-center justify-center"
                      aria-label="Delete module"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div className="p-2 space-y-1">
                    {m.lessons.map((l) => (
                      <div key={l.id} className="flex items-center gap-2 p-2 rounded-lg hover:bg-ink-50/70">
                        <LessonTypeIcon type={l.type} />
                        <input
                          value={l.title}
                          onChange={(e) => updateLesson(m.id, l.id, { title: e.target.value })}
                          placeholder="Lesson title"
                          className="flex-1 min-w-0 h-8 px-2 rounded-md bg-transparent text-sm outline-none focus:bg-white focus:border focus:border-ink-200"
                        />
                        <select
                          value={l.type}
                          onChange={(e) => updateLesson(m.id, l.id, { type: e.target.value as LessonType })}
                          className="h-8 px-2 rounded-md border border-ink-200 bg-white text-xs font-semibold"
                        >
                          <option value="video">Video</option>
                          <option value="reading">Reading</option>
                          <option value="quiz">Quiz</option>
                        </select>
                        <input
                          value={l.length}
                          onChange={(e) => updateLesson(m.id, l.id, { length: e.target.value })}
                          className="w-20 h-8 px-2 rounded-md border border-ink-200 bg-white text-xs text-ink-700"
                        />
                        <button
                          onClick={() => removeLesson(m.id, l.id)}
                          className="h-8 w-8 rounded-md text-ink-500 hover:text-danger-700 hover:bg-danger-50 flex items-center justify-center"
                          aria-label="Delete lesson"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => addLesson(m.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:text-brand-800 px-2 py-1.5"
                    >
                      <Plus size={12} strokeWidth={2.5} />
                      Add lesson
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </div>

        {/* Right sidebar — settings */}
        <aside className="space-y-4 lg:sticky lg:top-24 h-fit">
          <div className="rounded-2xl bg-white border border-ink-200 p-5">
            <h3 className="font-bold text-ink-900 mb-3">Preview</h3>
            <div className={`aspect-video rounded-xl bg-gradient-to-br from-brand-400 to-brand-700 flex items-center justify-center text-white font-display italic text-3xl mb-4`}>
              {title ? title.slice(0, 2).toUpperCase() : "Nw"}
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Badge tint="violet">{category}</Badge>
              {ceu > 0 && <Badge tint="emerald">{ceu} CEU</Badge>}
            </div>
            <div className="text-sm font-semibold text-ink-900 line-clamp-2">
              {title || "Untitled course"}
            </div>
            <div className="text-xs text-ink-500 mt-1 line-clamp-3">
              {summary || "Add a summary to show learners what they'll get."}
            </div>
            <div className="mt-3 pt-3 border-t border-ink-100 text-[11px] text-ink-500 space-y-1">
              <div><span className="text-ink-900 font-bold">{duration}h</span> · {level}</div>
              <div><span className="text-ink-900 font-bold">{modules.length}</span> modules · <span className="text-ink-900 font-bold">{totalLessons}</span> lessons</div>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-ink-200 p-5">
            <h3 className="font-bold text-ink-900 mb-3">Rollout</h3>

            <label className="flex items-start gap-3 p-3 -mx-2 rounded-xl hover:bg-ink-50 cursor-pointer transition">
              <span className={`mt-0.5 h-4 w-4 rounded border-2 flex items-center justify-center shrink-0 ${autoAssign ? "bg-brand-700 border-brand-700" : "border-ink-300"}`}>
                {autoAssign && <CircleCheck size={10} className="text-white" />}
              </span>
              <input
                type="checkbox"
                checked={autoAssign}
                onChange={(e) => setAutoAssign(e.target.checked)}
                className="hidden"
              />
              <div className="min-w-0">
                <div className="text-sm font-semibold text-ink-900">Auto-assign on publish</div>
                <div className="text-[11px] text-ink-500 mt-0.5">
                  Push to all learners in the {category} track.
                </div>
              </div>
            </label>

            <div className="mt-3 pt-3 border-t border-ink-100 text-xs text-ink-500">
              <div className="flex items-center gap-1.5 mb-1 text-brand-700">
                <Sparkles size={11} strokeWidth={2.5} />
                <span className="font-bold text-[10px] uppercase tracking-wide">AI suggestion</span>
              </div>
              Add at least <span className="font-bold text-ink-900">1 quiz per module</span> to qualify for CEU credits under most accreditors.
            </div>
          </div>
        </aside>
      </div>
    </div>
  );

  function updateModule(id: string, patch: Partial<Module>) {
    setModules(modules.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  }
  function updateLesson(moduleId: string, lessonId: string, patch: Partial<Lesson>) {
    setModules(
      modules.map((m) =>
        m.id !== moduleId ? m : { ...m, lessons: m.lessons.map((l) => (l.id === lessonId ? { ...l, ...patch } : l)) }
      )
    );
  }
  function removeLesson(moduleId: string, lessonId: string) {
    setModules(modules.map((m) => (m.id !== moduleId ? m : { ...m, lessons: m.lessons.filter((l) => l.id !== lessonId) })));
  }
  function addLesson(moduleId: string) {
    setModules(modules.map((m) => (m.id !== moduleId ? m : { ...m, lessons: [...m.lessons, emptyLesson()] })));
  }
}

function Section({
  title,
  subtitle,
  children,
  action,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl bg-white border border-ink-200 p-6">
      <div className="flex items-start justify-between mb-4 gap-3">
        <div>
          <h2 className="font-bold text-ink-900">{title}</h2>
          {subtitle && <p className="text-xs text-ink-500 mt-0.5">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function Field({
  label,
  children,
  required,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
  hint?: string;
}) {
  return (
    <label className="block">
      <div className="flex items-center gap-1 text-xs font-semibold text-ink-700 mb-1.5">
        {label}
        {required && <span className="text-danger-500">*</span>}
      </div>
      {children}
      {hint && <div className="text-[11px] text-ink-500 mt-1">{hint}</div>}
    </label>
  );
}

function LessonTypeIcon({ type }: { type: "video" | "reading" | "quiz" }) {
  const cfg = {
    video: { Icon: Video, cls: "bg-brand-50 text-brand-700" },
    reading: { Icon: FileText, cls: "bg-sky-50 text-sky-700" },
    quiz: { Icon: CircleCheck, cls: "bg-warning-50 text-warning-700" },
  }[type];
  const { Icon, cls } = cfg;
  return (
    <span className={`h-7 w-7 rounded-md flex items-center justify-center shrink-0 ${cls}`}>
      <Icon size={13} strokeWidth={2.25} />
    </span>
  );
}
