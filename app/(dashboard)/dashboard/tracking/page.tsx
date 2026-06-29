"use client";

import { motion } from "framer-motion";
import { ORDERS } from "@/lib/seed";

const STEP_LABELS: Record<string, string> = {
  placed: "Placed", confirmed: "Confirmed", in_progress: "In Progress", ready: "Ready", delivered: "Delivered",
};
const STATUS_COLORS: Record<string, string> = {
  placed: "#9b968c", confirmed: "#312c66", in_progress: "#d9743a", ready: "#f4c772", delivered: "#9ca77e",
};

export default function DashboardTrackingPage() {
  return (
    <div className="p-6 lg:p-10 min-h-screen">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <p className="telemetry text-[#9b968c] mb-1">◦ ADMIN · ORDER TRACKING</p>
        <h1 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "2rem" }} className="text-[#f4f1ea] mb-8">Tracking</h1>
      </motion.div>

      <div className="card-karoo overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.07]">
              {["Reference", "Customer", "Town", "Status", "Total", "Placed"].map((h) => (
                <th key={h} className="text-left px-4 py-3">
                  <span style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.14em" }} className="text-[#9b968c] uppercase">{h}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ORDERS.map((order, i) => (
              <motion.tr key={order.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: i * 0.08 }}
                className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                <td className="px-4 py-3">
                  <span style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.75rem", color: "#f4c772" }}>{order.reference}</span>
                </td>
                <td className="px-4 py-3 text-sm text-[#f4f1ea]">{order.customer}</td>
                <td className="px-4 py-3 text-sm text-[#9b968c]">{order.town}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 rounded-full text-white"
                    style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.55rem", letterSpacing: "0.1em", background: `${STATUS_COLORS[order.status]}30`, color: STATUS_COLORS[order.status] }}>
                    {STEP_LABELS[order.status].toUpperCase()}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, color: "#f4c772" }}>R{order.total}</span>
                </td>
                <td className="px-4 py-3 text-sm text-[#9b968c]">{new Date(order.placedAt).toLocaleDateString("en-ZA")}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
