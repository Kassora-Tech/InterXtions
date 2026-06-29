"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ORDERS } from "@/lib/seed";
import type { Order } from "@/lib/types";

const STEPS = ["placed", "confirmed", "in_progress", "ready", "delivered"] as const;
const STEP_LABELS: Record<string, string> = {
  placed: "Order Placed",
  confirmed: "Confirmed",
  in_progress: "In Progress",
  ready: "Ready",
  delivered: "Delivered",
};

function getStepIndex(status: Order["status"]) {
  return STEPS.indexOf(status as typeof STEPS[number]);
}

export default function TrackPage() {
  const [ref, setRef] = useState("");
  const [result, setResult] = useState<Order | null | "not-found">(null);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const found = ORDERS.find((o) => o.reference.toLowerCase() === ref.toLowerCase().trim());
    setResult(found ?? "not-found");
  }

  const stepIdx = result && result !== "not-found" ? getStepIndex(result.status) : -1;

  return (
    <div className="bg-[#0a0a0f] min-h-screen">
      <Navbar />
      <section className="pt-32 pb-12 px-6 max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="telemetry text-[#9ca77e] mb-4">◦ ORDER TRACKING · SIGNAL TRACE</p>
          <h1 className="text-display mb-4">Track your order.</h1>
          <p className="text-[#9b968c] mb-8">Enter your order or enquiry reference number below.</p>

          <form onSubmit={handleSearch} className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9b968c]" />
              <input
                type="text"
                value={ref}
                onChange={(e) => setRef(e.target.value)}
                placeholder="e.g. IXZ-2025-0047"
                className="w-full pl-10 pr-4 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] placeholder:text-[#9b968c] focus:outline-none focus:border-[#d9743a]/50 transition-colors"
              />
            </div>
            <button type="submit"
              className="px-5 py-3 bg-[#d9743a] hover:bg-[#b05524] text-white rounded-xl font-medium transition-colors">
              Track
            </button>
          </form>

          <p className="telemetry text-[#9b968c] mt-3">TRY: IXZ-2025-0047 · IXZ-2025-0048 · IXZ-2025-0049</p>
        </motion.div>

        {/* Result */}
        {result && result !== "not-found" && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mt-12">
            <div className="card-karoo p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="telemetry text-[#9b968c] mb-1">◦ REFERENCE</p>
                  <p style={{ fontFamily: "Geist Mono, monospace", fontWeight: 500, fontSize: "1rem", color: "#f4c772" }}>{result.reference}</p>
                </div>
                <div className="text-right">
                  <p className="telemetry text-[#9b968c] mb-1">◦ TOTAL</p>
                  <p style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1.4rem", color: "#f4c772" }}>R{result.total}</p>
                </div>
              </div>
              <p className="text-sm text-[#9b968c]">{result.customer} · {result.town}</p>
            </div>

            {/* Constellation stepper */}
            <div className="relative">
              {/* Line */}
              <div className="absolute top-4 left-0 right-0 h-px bg-[#1b1b25]" />
              <div
                className="absolute top-4 left-0 h-px bg-[#d9743a] transition-all duration-1000"
                style={{ width: `${stepIdx === 0 ? 0 : (stepIdx / (STEPS.length - 1)) * 100}%` }}
              />

              <div className="relative flex justify-between">
                {STEPS.map((step, i) => {
                  const done = i <= stepIdx;
                  const current = i === stepIdx;
                  return (
                    <div key={step} className="flex flex-col items-center gap-2">
                      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center relative z-10 transition-all duration-500 ${
                        done ? "border-[#d9743a] bg-[#d9743a]" : "border-[#1b1b25] bg-[#0a0a0f]"
                      } ${current ? "shadow-[0_0_20px_rgba(217,116,58,0.5)]" : ""}`}>
                        {done && (
                          <div className="w-2 h-2 rounded-full bg-white" />
                        )}
                        {current && (
                          <div className="absolute inset-0 rounded-full border-2 border-[#d9743a] animate-signal-ping" />
                        )}
                      </div>
                      <p className="telemetry text-center" style={{ color: done ? "#f4c772" : "#9b968c", fontSize: "0.55rem" }}>
                        {STEP_LABELS[step]}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {result === "not-found" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="mt-8">
            <div className="card-karoo p-6 text-center">
              <p className="text-[#9b968c]">That reference isn&apos;t in the network yet.</p>
              <p className="text-[#9b968c] text-sm mt-1">Check the number and try again.</p>
            </div>
          </motion.div>
        )}
      </section>
      <Footer />
    </div>
  );
}
