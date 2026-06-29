"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { OPPORTUNITIES } from "@/lib/seed";

const TYPE_COLORS: Record<string, string> = {
  job: "#d9743a",
  tender: "#312c66",
  project: "#9ca77e",
  initiative: "#f4c772",
};

const TYPE_LABELS: Record<string, string> = {
  job: "JOB",
  tender: "TENDER",
  project: "PROJECT",
  initiative: "INITIATIVE",
};

function daysLeft(deadline: string) {
  const d = Math.ceil((new Date(deadline).getTime() - Date.now()) / 86400000);
  return d > 0 ? `${d}d left` : "Closed";
}

export default function OpportunitiesPage() {
  const [type, setType] = useState("all");

  const filtered = useMemo(() =>
    type === "all" ? OPPORTUNITIES : OPPORTUNITIES.filter((o) => o.type === type),
    [type]
  );

  return (
    <div className="bg-[#0a0a0f] min-h-screen">
      <Navbar />

      <section className="pt-32 pb-12 px-6 max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="telemetry text-[#9ca77e] mb-4">◦ OPPORTUNITY BOARD · UPPER KAROO</p>
          <h1 className="text-display mb-4">Jobs, tenders, projects,<br />and community calls.</h1>
          <p className="text-[#9b968c] max-w-xl">Shared in the open — for the region, by the region.</p>
        </motion.div>
      </section>

      {/* Type filter */}
      <div className="border-b border-white/[0.07] mb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1 pb-0">
            {["all", "job", "tender", "project", "initiative"].map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`px-4 py-3 text-sm font-medium border-b-2 transition-all duration-200 -mb-px ${
                  type === t
                    ? "border-[#d9743a] text-[#f4f1ea]"
                    : "border-transparent text-[#9b968c] hover:text-[#f4f1ea]"
                }`}
                style={{ fontFamily: t === "all" ? undefined : "Geist Mono, monospace", fontSize: "0.75rem", letterSpacing: "0.1em" }}
              >
                {t === "all" ? "All" : TYPE_LABELS[t]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Feed */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <p className="telemetry text-[#9b968c] mb-6">◦ {filtered.length} OPPORTUNITIES</p>

        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-[#9b968c] text-lg mb-2">The board&apos;s quiet right now.</p>
            <p className="text-[#9b968c]">Post the first opportunity and watch the network respond.</p>
            <Link href="/auth/login" className="inline-flex mt-6 px-5 py-2.5 bg-[#d9743a] text-white rounded-xl text-sm font-medium hover:bg-[#b05524] transition-colors">
              Post an opportunity
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filtered.map((opp, i) => (
              <motion.div
                key={opp.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <Link href={`/opportunities/${opp.id}`} className="block group">
                  <div className="card-karoo p-6">
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      {/* Type tag */}
                      <div className="flex-shrink-0">
                        <span
                          className="px-2.5 py-1 rounded-lg text-white text-xs font-medium"
                          style={{
                            fontFamily: "Geist Mono, monospace",
                            letterSpacing: "0.12em",
                            background: TYPE_COLORS[opp.type],
                          }}
                        >
                          {TYPE_LABELS[opp.type]}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h3
                          style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1.2rem" }}
                          className="text-[#f4f1ea] group-hover:text-[#f4c772] transition-colors duration-200 mb-1"
                        >
                          {opp.title}
                        </h3>
                        <div className="flex flex-wrap gap-3 text-sm text-[#9b968c]">
                          <span>{opp.poster}</span>
                          <span>·</span>
                          <span>{opp.town}</span>
                          {(opp.reward || opp.budget) && (
                            <>
                              <span>·</span>
                              <span className="text-[#f4c772]">{opp.reward || opp.budget}</span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Deadline */}
                      <div className="flex-shrink-0 text-right">
                        <div className="flex items-center gap-1.5 text-[#9b968c]"
                          style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.65rem", letterSpacing: "0.12em" }}>
                          <Clock className="w-3 h-3" />
                          {daysLeft(opp.deadline)}
                        </div>
                        <div className="flex items-center justify-end gap-1 text-[#d9743a] text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          View <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex gap-2 mt-4 flex-wrap">
                      {opp.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 rounded-full border border-white/[0.07] text-[#9b968c]"
                          style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.1em" }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
