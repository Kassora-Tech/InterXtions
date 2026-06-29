export const dynamic = "force-dynamic";

import { DashboardSidebar } from "@/components/layout/DashboardSidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#0a0a0f]">
      <DashboardSidebar />
      <main className="flex-1 min-w-0 lg:ml-64">
        {children}
      </main>
    </div>
  );
}
