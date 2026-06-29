"use client";

import { motion } from "framer-motion";
import { CheckCircle2, MapPin } from "lucide-react";
import { BUSINESSES } from "@/lib/seed";
import { toast } from "sonner";

export default function DashboardDirectoryPage() {
  return (
    <div className="p-6 lg:p-10 min-h-screen">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="telemetry text-[#9b968c] mb-1">◦ ADMIN · BUSINESS DIRECTORY</p>
            <h1 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "2rem" }} className="text-[#f4f1ea]">
              Directory Management
            </h1>
          </div>
          <button onClick={() => toast.info("Add listing form coming soon")}
            className="px-4 py-2.5 bg-[#d9743a] hover:bg-[#b05524] text-white rounded-xl text-sm font-medium transition-colors">
            + Add listing
          </button>
        </div>
      </motion.div>

      <div className="card-karoo overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.07]">
                {["Business", "Category", "Town", "Status", "Rating", "Actions"].map((h) => (
                  <th key={h} className="text-left px-4 py-3">
                    <span style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.14em" }}
                      className="text-[#9b968c] uppercase">{h}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {BUSINESSES.map((b, i) => (
                <motion.tr key={b.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-[#1b1b25] border border-white/[0.07] flex items-center justify-center flex-shrink-0">
                        <span style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "0.9rem", color: "#d9743a" }}>{b.name[0]}</span>
                      </div>
                      <div>
                        <p className="text-sm text-[#f4f1ea] font-medium">{b.name}</p>
                        <p className="text-xs text-[#9b968c]">{b.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-[#9b968c]">{b.category}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1 text-sm text-[#9b968c]"><MapPin className="w-3 h-3" />{b.town}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border w-fit ${
                      b.verified ? "border-[#9ca77e]/30 text-[#9ca77e]" : "border-white/[0.07] text-[#9b968c]"
                    }`} style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.55rem", letterSpacing: "0.1em" }}>
                      {b.verified ? <><CheckCircle2 className="w-2.5 h-2.5" /> VERIFIED</> : "PENDING"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.75rem", color: "#f4c772" }}>{b.rating}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => toast.info(`Edit ${b.name}`)}
                        className="px-2.5 py-1 rounded-lg border border-white/[0.07] text-[#9b968c] hover:text-[#f4f1ea] hover:border-white/[0.15] transition-colors"
                        style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.08em" }}>
                        EDIT
                      </button>
                      <button onClick={() => toast.error(`Remove ${b.name}`)}
                        className="px-2.5 py-1 rounded-lg border border-white/[0.07] text-[#9b968c] hover:text-red-400 hover:border-red-400/30 transition-colors"
                        style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.08em" }}>
                        DEL
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
