# Edge Edu — Next.js end-to-end workflow

A production-grade Next.js rebuild of the Edge Edu LMS flow, addressing every issue from the design review and adding the patterns the original Figma was missing.

## What's in this build

Eight fully-composed routes covering the complete learner journey:

| Route                      | What it is                                                           |
| -------------------------- | -------------------------------------------------------------------- |
| `/`                        | Marketing landing page                                               |
| `/sign-in`                 | Sign in (with SSO option, "keep me signed in", forgot password link) |
| `/sign-up`                 | Role-selector onboarding (Nurse / Scribe / Compliance / Telehealth / Admin) |
| `/verify-email`            | Email verification confirmation                                      |
| `/forgot-password`         | Password reset request                                               |
| `/password-sent`           | Reset link confirmation with step-by-step "what happens next"        |
| `/dashboard`               | Logged-in home — greeting, continue-learning, stats, charts, priorities, deadlines |
| `/courses/[id]`            | Course detail page — hero, outcomes, skills, about, collapsible syllabus, instructor, sticky enroll card |

All eight courses in `lib/data.ts` have dedicated pages — try `/courses/hipaa-fundamentals`, `/courses/medication-safety`, `/courses/patient-communication`, etc.

## What changed from the original Figma

Every item from the design review made it into the build:

**Strategic / content**
- Trust bar switched from Google/Microsoft/Amazon/Meta/Apple/Netflix to Edge's actual healthcare clients (DHR Health, Reminder Media, Knippenberg, United Medical Doctors, Covenant Care, Atlas Pediatrics)
- Career paths replaced — generic Full-Stack Developer/Data Scientist/UX/Cloud swapped for RN Compliance Specialist, Certified Medical Scribe, Telehealth Coordinator, Clinical Team Leader
- Popular Courses tabs now actually filter the grid (click Compliance, see compliance courses)
- Course catalog is eight distinct healthcare courses with unique content, not 12 identical "Dental Healthcare Complete Bootcamp" placeholders
- Compliance section added — HIPAA, SOC 2 Type II, ISO 27001, HITRUST r2 badges (what healthcare B2B buyers actually look for)

**Hero**
- Full hero rewrite with H1, italic serif emphasis phrase, subcopy, live search input with arrow-CTA, role pills, outcomes stats, and a floating course-preview stack on the right (streak chip + progress card + certificate peek)
- Outcomes-focused proof: "2,400+ active learners this week", "92% first-attempt pass rate", "50+ partner facilities"

**Dashboard**
- Added Continue Learning strip at the top (the missing high-impact pattern)
- Streak surfaced prominently in the greeting row
- AI "Your learning profile" panel tagged as "built from your last 90 days"
- Annual HIPAA recertification banner tied to actual course progress
- Fixed inconsistent accent colors — career-path cards and dept cards now derive tint systematically from the data model, no more per-card color randomness

**Course detail**
- Replaced bare 2-line certificate preview with an actual credential mockup (frame, seal, recipient line, instructor signature, date, CEU credit line)
- CEU-eligible badge on every card with credit count + accreditor (ANCC, APA)
- Collapsible syllabus with lesson-level type icons (video / quiz / reading)
- Sticky enroll card with "preview 2 lessons free" + share/gift actions

**Design system**
- Purple brand preserved but executed with proper design tokens (tailwind theme tokens in `tailwind.config.ts`)
- Two type families: Plus Jakarta Sans (body) + Instrument Serif (display italic accents — used for the word "actually" in headlines, certificate text, and role glyphs)
- CSS-only `CourseArt` component replaces the repeated stock photo — each course gets a distinct tinted cover with its own monogram glyph
- Proper focus rings, stagger animations on hero entry, consistent section padding

## Tech stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS 3** with custom theme
- **Lucide React** for icons
- **class-variance-authority** for component variants
- Google Fonts loaded via `next/font` (no layout shift)

## Setup

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
npm start
```

Open `http://localhost:3000` and walk the full flow:

1. Land on `/` → click **Get started** → `/sign-up`
2. Pick a role + fill the form → `/verify-email`
3. Back to `/sign-in` → **Forgot?** → `/forgot-password` → `/password-sent`
4. Sign in → `/dashboard`
5. Click any course from dashboard or landing → `/courses/[id]`

## File structure

```
edge-edu/
├── app/
│   ├── layout.tsx                      # Root — fonts, metadata
│   ├── globals.css                     # Tailwind + custom utilities
│   ├── (marketing)/
│   │   └── page.tsx                    # Landing
│   ├── (auth)/
│   │   ├── sign-in/page.tsx
│   │   ├── sign-up/page.tsx
│   │   ├── verify-email/page.tsx
│   │   ├── forgot-password/page.tsx
│   │   └── password-sent/page.tsx
│   └── (app)/
│       ├── layout.tsx                  # Sidebar + topbar shell
│       ├── dashboard/page.tsx
│       └── courses/[id]/page.tsx       # Dynamic course route
├── components/
│   ├── ui/                             # Primitives: Button, Badge, Input, Logo, CourseArt, CourseCard, Section
│   ├── marketing/                      # Navbar, Hero, FeaturedCourses, PopularCourses, CareerPaths, Certification, Compliance, CTA, Footer, ClientsBar
│   ├── auth/                           # AuthSplitLayout (shared by 5 auth pages)
│   ├── dashboard/                      # Sidebar, ContinueLearning, StatsRow, DeptCards, Panels (Journey/Profile/Weekly/Priorities/Milestones/Deadlines), Recommended
│   └── course/                         # CourseSections (Hero, WhatYoullLearn, Skills, About, Syllabus, Instructor, EnrollCard)
├── lib/
│   ├── data.ts                         # All mock data — courses, career paths, clients, user, compliance
│   └── utils.ts                        # cn() helper
├── public/                             # Empty — no bitmap assets needed (CourseArt is CSS/SVG)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
└── next.config.mjs
```

## Where to extend

- **Auth wiring**: the forms currently just link to the next page. Hook up NextAuth, Clerk, or your own backend — all inputs already have proper `name`/`type`/`autoComplete` attributes.
- **Course data**: `lib/data.ts` is a flat array. Swap for a CMS, DB, or API. Shape stays the same.
- **Syllabus**: only `hipaa-fundamentals` and `medication-safety` have full syllabus arrays populated — the rest have empty arrays so the component hides gracefully. Fill in as courses go live.
- **Images**: `CourseArt` is CSS/SVG so no image pipeline is needed. If you want photography, it lives in one component — swap the JSX and you're done everywhere.

## Design tokens (for the Figma file)

If you want to bring this back into Figma, the live design tokens are in `tailwind.config.ts`:

- Brand purple ramp: `#F5F2FC` → `#30114D` (50 → 900)
- Ink (text/neutral): `#FBFAFD` → `#14101E` (50 → 900, warm-tinted rather than slate-gray)
- Semantic: success, warning, danger each with 50/500/700
- Fonts: Plus Jakarta Sans (body), Instrument Serif (display italic)
- Display heading scale: `display-xl` / `display-lg` / `display-md` with `clamp()` for responsive sizing
- Custom shadows: `soft`, `lift`, `glow`

## Review-to-code traceability

| Review finding                                          | Where it's fixed                                                           |
| ------------------------------------------------------- | -------------------------------------------------------------------------- |
| Hero had no H1, no CTA, no search                       | `components/marketing/Hero.tsx`                                            |
| Featured and Popular looked identical                   | Featured = 3 large distinct cards; Popular = 4-col grid with working tabs  |
| Category tabs didn't filter                             | `PopularCourses.tsx` — `useState` + `.filter()`                            |
| Every card used the same stock photo                    | `components/ui/CourseArt.tsx` generates a unique cover per course          |
| Career paths were generic tech                          | `lib/data.ts` → healthcare-aligned paths + `CareerPaths.tsx`               |
| Trust bar used FAANG logos                              | `ClientsBar.tsx` uses real Edge clients from `lib/data.ts`                 |
| No compliance badges                                    | Dedicated `Compliance.tsx` section with HIPAA / SOC 2 / ISO / HITRUST      |
| Inconsistent "Explore path →" colors                    | `CareerPaths.tsx` → tint derived systematically from data                  |
| Certificate card didn't look like a certificate         | `Certification.tsx` has a full credential preview with frame, seal, signature |
| No "continue where you left off" on dashboard           | `ContinueLearning.tsx`                                                     |
| Streak not surfaced on landing/dashboard                | Greeting row chip on dashboard, floating chip on hero                      |
| No CEU badges on courses                                | Every `CourseCard` shows `ceuCredits` when > 0; course detail shows accreditor |
| Outcomes-focused social proof missing                   | Hero stats row + Certification stats strip + "92% pass rate" throughout    |
| Dropdown menu stuck-open                                | Dashboard avatar is hover/click state only, not rendered inline            |

Everything else from the review (section padding rhythm, sentence-case copy, proper focus rings, monochrome client logos instead of 40%-opacity gray text) is applied at the component level via Tailwind utilities.
