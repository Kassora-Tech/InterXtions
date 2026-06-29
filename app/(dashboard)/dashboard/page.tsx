"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Users, ShoppingBag, Briefcase, FileText, TrendingUp, MessageCircle } from "lucide-react";
import { AnimatedCounter } from "@/components/effects/AnimatedCounter";
import { BUSINESSES, OPPORTUNITIES, PRODUCTS, BLOG_POSTS, ORDERS } from "@/lib/seed";

const STATS = [
  { label: "Members", value: BUSINESSES.length, icon: Users, color: "#d9743a", href: "/dashboard/directory" },
  { label: "Products", value: PRODUCTS.length, icon: ShoppingBag, color: "#f4c772", href: "/dashboard/store" },
  { label: "Opportunities", value: OPPORTUNITIES.length, icon: Briefcase, color: "#9ca77e", href: "/dashboard/opportunities" },
  { label: "Posts", value: BLOG_POSTS.length, icon: FileText, color: "#312c66", href: "/dashboard/blog" },
];

const RECENT_ORDERS = ORDERS.slice(0, 3);

export default function DashboardOverview() {
  return (
    <div className="p-6 lg:p-10 min-h-screen">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <p className="telemetry text-[#9b968c] mb-2">◦ GOOD MORNING · BRITSTOWN</p>
        <h1 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "2rem" }} className="text-[#f4f1ea] mb-8">
          Network Overview
        </h1>
      </motion.div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {STATS.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}>
              <Link href={stat.href} className="block group">
                <div className="card-karoo p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${stat.color}18` }}>
                      <Icon className="w-4.5 h-4.5" style={{ color: stat.color }} />
                    </div>
                    <TrendingUp className="w-3.5 h-3.5 text-[#9ca77e] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="stat-number mb-1">
                    <AnimatedCounter target={stat.value} />
                  </div>
                  <p className="telemetry text-[#9b968c]">{stat.label}</p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Recent orders + quick actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent orders */}
        <div className="card-karoo p-6">
          <div className="flex items-center justify-between mb-5">
            <p className="telemetry text-[#9b968c]">◦ RECENT ORDERS</p>
            <Link href="/dashboard/tracking" className="telemetry text-[#d9743a] hover:text-[#f0944e] transition-colors">VIEW ALL →</Link>
          </div>
          <div className="space-y-3">
            {RECENT_ORDERS.map((order) => (
              <div key={order.id} className="flex items-center justify-between py-3 border-b border-white/[0.05] last:border-0">
                <div>
                  <p className="text-sm text-[#f4f1ea]">{order.reference}</p>
                  <p className="telemetry text-[#9b968c]">{order.customer} · {order.town}</p>
                </div>
                <div className="text-right">
                  <p style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, color: "#f4c772", fontSize: "1rem" }}>R{order.total}</p>
                  <span className={`px-2 py-0.5 rounded-full text-white`}
                    style={{
                      fontFamily: "Geist Mono, monospace", fontSize: "0.55rem", letterSpacing: "0.1em",
                      background: order.status === "delivered" ? "#9ca77e44" : order.status === "in_progress" ? "#d9743a44" : "#312c6644",
                    }}>
                    {order.status.replace("_", " ").toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="card-karoo p-6">
          <p className="telemetry text-[#9b968c] mb-5">◦ QUICK ACTIONS</p>
          <div className="space-y-2">
            {[
              { label: "Add business listing", href: "/dashboard/directory", icon: Users, color: "#d9743a" },
              { label: "Add product", href: "/dashboard/store", icon: ShoppingBag, color: "#f4c772" },
              { label: "Post opportunity", href: "/dashboard/opportunities", icon: Briefcase, color: "#9ca77e" },
              { label: "Write blog post", href: "/dashboard/blog", icon: FileText, color: "#312c66" },
              { label: "View enquiries", href: "/dashboard/settings", icon: MessageCircle, color: "#d9743a" },
            ].map((action) => {
              const Icon = action.icon;
              return (
                <Link key={action.label} href={action.href}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/[0.03] transition-colors group">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${action.color}18` }}>
                    <Icon className="w-4 h-4" style={{ color: action.color }} />
                  </div>
                  <span className="text-sm text-[#9b968c] group-hover:text-[#f4f1ea] transition-colors">{action.label}</span>
                  <span className="ml-auto text-[#9b968c] group-hover:text-[#d9743a] transition-colors text-sm">→</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
