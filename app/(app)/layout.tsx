import { AppNavbar } from "@/components/marketing/Navbar";

// Rydon-style LMS shell: full-width top navbar + sub-tabs, no left sidebar.
// The navbar renders its own sub-tab row, so the page content starts flush
// under both and uses the full viewport width.
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <AppNavbar />
      <main className="flex-1 min-w-0 bg-white">{children}</main>
    </div>
  );
}
