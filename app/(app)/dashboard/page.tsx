import { Flame } from "lucide-react";
import { HeroCarousel } from "@/components/dashboard/HeroCarousel";
import { ContinueLearning } from "@/components/dashboard/ContinueLearning";
import { StatsRow, DeptCards } from "@/components/dashboard/StatsRow";
import {
  LearningJourney,
  LearningProfile,
  WeeklyActivity,
  TodayPriorities,
  Milestones,
  UpcomingDeadlines,
} from "@/components/dashboard/Panels";
import { Recommended } from "@/components/dashboard/Recommended";
import { currentUser } from "@/lib/data";

export default function DashboardPage() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="max-w-[1440px] w-full mx-auto px-6 lg:px-8 py-8">
      {/* Greeting + streak */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-display-md font-display font-bold text-ink-900 tracking-tight">
            {greeting}, {currentUser.firstName}
          </h1>
          <p className="mt-1 text-sm text-ink-600">
            {currentUser.role} · {currentUser.facility}
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 h-10 rounded-full bg-gradient-to-r from-amber-50 to-brand-50 border border-amber-100">
          <Flame size={15} className="text-amber-600" strokeWidth={2} />
          <span className="text-sm font-bold text-ink-900">
            {currentUser.streak}-day streak
          </span>
          <span className="text-xs text-ink-500">· keep it going</span>
        </div>
      </div>

      {/* Rydon-style hero carousel banner */}
      <HeroCarousel />

      <ContinueLearning />
      <StatsRow />
      <DeptCards />

      {/* Learning analytics — 2-up on desktop */}
      <div className="grid lg:grid-cols-2 gap-5 mb-8">
        <LearningJourney />
        <LearningProfile />
      </div>

      <Recommended />

      {/* Rydon-style wide panel row: priorities, activity, milestones, deadlines */}
      <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-5 mt-8">
        <WeeklyActivity />
        <TodayPriorities />
        <Milestones />
        <UpcomingDeadlines />
      </div>
    </div>
  );
}
