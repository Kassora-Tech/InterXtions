"use client";

import { motion } from "framer-motion";
import { OPPORTUNITIES } from "@/lib/seed";
import { Clock } from "lucide-react";
import { toast } from "sonner";

const TYPE_COLORS: Record<string, string> = { job: "#d9743a", tender: "#312c66", project: "#9ca77e", initiative: "#f4c772" };

export default function DashboardOpportunitiesPage() {
  return (
    <div className="p-6 lg:p-10 min-h-screen">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="telemetry text-[#9b968c] mb-1">◦ ADMIN · OPPORTUNITIES</p>
            <h1 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "2rem" }} className="text-[#f4f1ea]">Opportunities Board</h1>
          </div>
          <button onClick={() => toast.info("Post opportunity form coming soon")}
            className="px-4 py-2.5 bg-[#d9743a] hover:bg-[#b05524] text-white rounded-xl text-sm font-medium transition-colors">
            + Post opportunity
          </button>
        </div>
      </motion.div>

      <div className="space-y-3">
        {OPPORTUNITIES.map((opp, i) => (
          <motion.div key={opp.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.06 }}
            className="card-karoo p-5 flex items-center gap-4">
            <span className="px-2.5 py-1 rounded-lg text-white text-xs flex-shrink-0"
              style={{ fontFamily: "Geist Mono, monospace", letterSpacing: "0.1em", background: TYPE_COLORS[opp.type] }}>
              {opp.type.toUpperCase()}
            </span>
            <div className="flex-1 min-w-0">
              <h3 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1.05rem" }} className="text-[#f4f1ea] truncate">{opp.title}</h3>
              <p className="telemetry text-[#9b968c]">{opp.poster} · {opp.town} {opp.reward ? `· ${opp.reward}` : ""}</p>
            </div>
            <div className="flex items-center gap-2 text-[#9b968c] flex-shrink-0"
              style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.1em" }}>
              <Clock className="w-3 h-3" />{new Date(opp.deadline).toLocaleDateString("en-ZA")}
            </div>
            <button onClick={() => toast.info(`Edit: ${opp.title}`)}
              className="px-3 py-1.5 rounded-xl border border-white/[0.07] text-[#9b968c] hover:text-[#f4f1ea] text-xs transition-colors flex-shrink-0"
              style={{ fontFamily: "Geist Mono, monospace", letterSpacing: "0.08em" }}>EDIT</button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
