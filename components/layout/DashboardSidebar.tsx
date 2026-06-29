"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Users, ShoppingBag, FileText, Briefcase,
  Calendar, FolderOpen, Package, BarChart3, Settings, LogOut
} from "lucide-react";

const NAV = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Directory", href: "/dashboard/directory", icon: Users },
  { label: "Store", href: "/dashboard/store", icon: ShoppingBag },
  { label: "Blog", href: "/dashboard/blog", icon: FileText },
  { label: "Opportunities", href: "/dashboard/opportunities", icon: Briefcase },
  { label: "Calendar", href: "/dashboard/calendar", icon: Calendar },
  { label: "Documents", href: "/dashboard/documents", icon: FolderOpen },
  { label: "Tracking", href: "/dashboard/tracking", icon: Package },
  { label: "Reports", href: "/dashboard/reports", icon: BarChart3 },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-[#13131b] border-r border-white/[0.07] flex flex-col z-40 hidden lg:flex">
      {/* Wordmark */}
      <div className="p-5 border-b border-white/[0.07]">
        <Link href="/">
          <span style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 900, fontSize: "1.1rem", color: "#f4f1ea" }}>
            INTER<span style={{ color: "#d9743a" }}>·X·</span>TIONSZA
          </span>
        </Link>
        <p className="telemetry text-[#9b968c] mt-1">◦ DASHBOARD</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
        {NAV.map(({ label, href, icon: Icon }) => {
          const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                active
                  ? "bg-[#d9743a]/10 text-[#d9743a] border border-[#d9743a]/20"
                  : "text-[#9b968c] hover:text-[#f4f1ea] hover:bg-white/[0.03]"
              }`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
              {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#d9743a]" />}
            </Link>
          );
        })}
      </nav>

      {/* User strip */}
      <div className="p-4 border-t border-white/[0.07]">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#312c66] to-[#d9743a] flex items-center justify-center flex-shrink-0">
            <span style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "0.9rem", color: "white" }}>L</span>
          </div>
          <div className="min-w-0">
            <p className="text-sm text-[#f4f1ea] font-medium truncate">Louis van der Merwe</p>
            <p className="telemetry text-[#9b968c]">◦ ADMIN</p>
          </div>
        </div>
        <Link href="/auth/login"
          className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-[#9b968c] hover:text-[#f4f1ea] hover:bg-white/[0.03] transition-colors w-full">
          <LogOut className="w-4 h-4" /> Sign out
        </Link>
      </div>
    </aside>
  );
}
