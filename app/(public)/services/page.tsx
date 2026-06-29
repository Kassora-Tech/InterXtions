"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Hammer, Palette, Briefcase, Wheat, Truck, Compass, Monitor, Heart } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BUSINESSES } from "@/lib/seed";

const CATEGORIES = [
  { name: "Trades", icon: Hammer, color: "#d9743a", count: 2 },
  { name: "Creative", icon: Palette, color: "#f4c772", count: 2 },
  { name: "Professional", icon: Briefcase, color: "#312c66", count: 1 },
  { name: "Agriculture", icon: Wheat, color: "#9ca77e", count: 3 },
  { name: "Logistics", icon: Truck, color: "#d9743a", count: 1 },
  { name: "Tourism", icon: Compass, color: "#f4c772", count: 1 },
  { name: "Tech", icon: Monitor, color: "#312c66", count: 1 },
  { name: "Care", icon: Heart, color: "#9ca77e", count: 1 },
];

export default function ServicesPage() {
  return (
    <div className="bg-[#0a0a0f] min-h-screen">
      <Navbar />
      <section className="pt-32 pb-12 px-6 max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="telemetry text-[#9ca77e] mb-4">◦ SERVICE EXCHANGE · UPPER KAROO</p>
          <h1 className="text-display mb-4">Skills available<br />across the plateau.</h1>
          <p className="text-[#9b968c] max-w-xl">Browse by category — every listing links to a verified professional or business you can contact directly.</p>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div key={cat.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}>
                <Link href={`/directory?category=${cat.name}`} className="block group">
                  <div className="card-karoo p-6 flex flex-col items-center text-center gap-4">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: `${cat.color}18` }}>
                      <Icon className="w-7 h-7" style={{ color: cat.color }} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1.1rem" }}
                        className="text-[#f4f1ea] mb-1">{cat.name}</h3>
                      <p className="telemetry text-[#9b968c]">{cat.count} LISTED</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Skills available now rail */}
        <div>
          <p className="telemetry text-[#9b968c] mb-6">◦ AVAILABLE NOW</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {BUSINESSES.filter((b) => b.open).map((b, i) => (
              <motion.div key={b.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}>
                <Link href={`/directory/${b.slug}`} className="block group">
                  <div className="card-karoo p-4 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#1b1b25] border border-white/[0.07] flex items-center justify-center flex-shrink-0">
                      <span style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, color: "#d9743a" }}>{b.name[0]}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "0.95rem" }}
                        className="text-[#f4f1ea] truncate">{b.name}</p>
                      <p className="telemetry text-[#9b968c]">◦ {b.category} · {b.town}</p>
                    </div>
                    <div className="w-2 h-2 rounded-full bg-[#9ca77e] flex-shrink-0" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
