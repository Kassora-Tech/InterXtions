"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin, Star, Search, SlidersHorizontal, CheckCircle2, Clock } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BUSINESSES } from "@/lib/seed";

const CATEGORIES = ["All", "Trades", "Creative", "Professional", "Agriculture", "Logistics", "Tourism", "Tech", "Care"];
const TOWNS = ["All towns", "Britstown", "De Aar", "Hanover", "Victoria West", "Richmond", "Hopetown", "Carnarvon", "Williston", "Vosburg", "Petrusville"];

export default function DirectoryPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [town, setTown] = useState("All towns");
  const [verified, setVerified] = useState(false);
  const [openNow, setOpenNow] = useState(false);

  const filtered = useMemo(() => {
    return BUSINESSES.filter((b) => {
      if (search && !b.name.toLowerCase().includes(search.toLowerCase()) && !b.blurb.toLowerCase().includes(search.toLowerCase())) return false;
      if (category !== "All" && b.category !== category) return false;
      if (town !== "All towns" && b.town !== town) return false;
      if (verified && !b.verified) return false;
      if (openNow && !b.open) return false;
      return true;
    });
  }, [search, category, town, verified, openNow]);

  return (
    <div className="bg-[#0a0a0f] min-h-screen">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-16 px-6 max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="telemetry text-[#9ca77e] mb-4">◦ BUSINESS DISCOVERY · {BUSINESSES.length} LISTED</p>
          <h1 className="text-display mb-4">Find the right people<br />in the right place.</h1>
          <p className="text-[#9b968c] max-w-xl">Trusted businesses and professionals across the Upper Karoo — verified, rated, and ready to work.</p>
        </motion.div>
      </section>

      {/* Search + filters */}
      <div className="sticky top-16 z-30 bg-[#0a0a0f]/95 backdrop-blur-md border-b border-white/[0.07] py-4">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9b968c]" />
              <input
                type="text"
                placeholder="Find a plumber in De Aar…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-sm text-[#f4f1ea] placeholder:text-[#9b968c] focus:outline-none focus:border-[#d9743a]/50 transition-colors"
              />
            </div>

            {/* Category */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-4 py-2.5 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-sm text-[#f4f1ea] focus:outline-none focus:border-[#d9743a]/50 transition-colors"
            >
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>

            {/* Town */}
            <select
              value={town}
              onChange={(e) => setTown(e.target.value)}
              className="px-4 py-2.5 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-sm text-[#f4f1ea] focus:outline-none focus:border-[#d9743a]/50 transition-colors"
            >
              {TOWNS.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>

            {/* Filters */}
            <div className="flex gap-2">
              <button
                onClick={() => setVerified(!verified)}
                className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-sm font-medium transition-all duration-200 ${
                  verified ? "bg-[#9ca77e]/15 border-[#9ca77e]/40 text-[#9ca77e]" : "bg-[#1b1b25] border-white/[0.07] text-[#9b968c]"
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Verified
              </button>
              <button
                onClick={() => setOpenNow(!openNow)}
                className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-sm font-medium transition-all duration-200 ${
                  openNow ? "bg-[#9ca77e]/15 border-[#9ca77e]/40 text-[#9ca77e]" : "bg-[#1b1b25] border-white/[0.07] text-[#9b968c]"
                }`}
              >
                <Clock className="w-3.5 h-3.5" /> Open now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <section className="py-10 max-w-7xl mx-auto px-6">
        <p className="telemetry text-[#9b968c] mb-6">◦ {filtered.length} RESULTS</p>

        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-display text-[#1b1b25] mb-4">...</p>
            <p className="text-[#9b968c] text-lg">No matches in this corner of the Karoo yet.</p>
            <p className="text-[#9b968c]">Try a nearby town — or be the first to list here.</p>
            <Link href="/auth/signup" className="inline-flex mt-6 px-5 py-2.5 bg-[#d9743a] text-white rounded-xl text-sm font-medium hover:bg-[#b05524] transition-colors">
              List your business
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((b, i) => (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Link href={`/directory/${b.slug}`} className="block h-full group">
                  <div className="card-karoo p-5 h-full flex flex-col gap-4">
                    {/* Header */}
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-xl bg-[#1b1b25] border border-white/[0.07] flex items-center justify-center flex-shrink-0">
                        <span style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1.1rem", color: "#d9743a" }}>
                          {b.name[0]}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1.1rem" }} className="text-[#f4f1ea] truncate">
                            {b.name}
                          </h3>
                          {b.verified && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#9ca77e] flex-shrink-0" />
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-xs px-2 py-0.5 rounded-full border border-white/[0.07] text-[#9b968c]"
                            style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.1em" }}>
                            {b.category}
                          </span>
                          <span className={`text-xs px-2 py-0.5 rounded-full border ${b.open ? "border-[#9ca77e]/30 text-[#9ca77e]" : "border-white/[0.07] text-[#9b968c]"}`}
                            style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.1em" }}>
                            {b.open ? "OPEN" : "CLOSED"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Town */}
                    <div className="flex items-center gap-1.5 text-[#9b968c] text-sm">
                      <MapPin className="w-3.5 h-3.5" />
                      {b.town}, Northern Cape
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-1.5">
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, j) => (
                          <Star key={j} className={`w-3 h-3 ${j < Math.round(b.rating) ? "text-[#f4c772] fill-[#f4c772]" : "text-[#9b968c]"}`} />
                        ))}
                      </div>
                      <span className="text-[#9b968c] text-xs">{b.rating} ({b.reviewCount})</span>
                    </div>

                    {/* Blurb */}
                    <p className="text-[#9b968c] text-sm leading-relaxed line-clamp-2 flex-1">{b.blurb}</p>

                    {/* Telemetry */}
                    <p className="telemetry text-[#9b968c]">◦ MEMBER SINCE {b.memberSince} · {b.enquiries} ENQUIRIES</p>

                    {/* CTA */}
                    <div className="flex items-center justify-between pt-3 border-t border-white/[0.05]">
                      <span className="text-[#d9743a] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        View profile →
                      </span>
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
