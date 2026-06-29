"use client";

import { motion } from "framer-motion";
import { PRODUCTS } from "@/lib/seed";
import { MapPin } from "lucide-react";
import { toast } from "sonner";

export default function DashboardStorePage() {
  return (
    <div className="p-6 lg:p-10 min-h-screen">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="telemetry text-[#9b968c] mb-1">◦ ADMIN · STORE</p>
            <h1 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "2rem" }} className="text-[#f4f1ea]">Products</h1>
          </div>
          <button onClick={() => toast.info("Add product form coming soon")}
            className="px-4 py-2.5 bg-[#d9743a] hover:bg-[#b05524] text-white rounded-xl text-sm font-medium transition-colors">
            + Add product
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {PRODUCTS.map((p, i) => (
          <motion.div key={p.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="card-karoo p-5">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex-1 min-w-0">
                <h3 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1rem" }} className="text-[#f4f1ea] mb-1">{p.name}</h3>
                <div className="flex items-center gap-1 text-xs text-[#9b968c] mb-1"><MapPin className="w-3 h-3" />{p.town}</div>
                <p className="telemetry text-[#9b968c]">{p.category}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1.2rem", color: "#f4c772" }}>R{p.price}</p>
                <span className={`px-2 py-0.5 rounded-full border text-xs ${p.inStock ? "border-[#9ca77e]/30 text-[#9ca77e]" : "border-white/[0.07] text-[#9b968c]"}`}
                  style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.55rem", letterSpacing: "0.1em" }}>
                  {p.inStock ? "IN STOCK" : "OUT"}
                </span>
              </div>
            </div>
            <p className="text-xs text-[#9b968c] line-clamp-2 mb-3">{p.description}</p>
            <div className="flex gap-2">
              <button onClick={() => toast.info(`Edit: ${p.name}`)}
                className="flex-1 py-1.5 rounded-lg border border-white/[0.07] text-[#9b968c] hover:text-[#f4f1ea] text-xs transition-colors"
                style={{ fontFamily: "Geist Mono, monospace", letterSpacing: "0.08em" }}>EDIT</button>
              <button onClick={() => toast.error("Remove product?")}
                className="flex-1 py-1.5 rounded-lg border border-white/[0.07] text-[#9b968c] hover:text-red-400 text-xs transition-colors"
                style={{ fontFamily: "Geist Mono, monospace", letterSpacing: "0.08em" }}>REMOVE</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
