"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { AnimatedCounter } from "@/components/effects/AnimatedCounter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const STATS = [
  { value: 142, suffix: "", label: "Members Listed" },
  { value: 9, suffix: "", label: "Towns Connected" },
  { value: 38, suffix: "+", label: "Service Categories" },
  { value: 2400, suffix: "km²", label: "Region Covered" },
];

const PILLARS = [
  {
    name: "Directory",
    color: "#d9743a",
    text: "Every business and professional in the Upper Karoo — indexed, verified, and discoverable by anyone with signal.",
  },
  {
    name: "Services",
    color: "#f4c772",
    text: "Skills exchange that respects how the Karoo works: relationships first, paperwork second.",
  },
  {
    name: "Opportunities",
    color: "#9ca77e",
    text: "Jobs, tenders, and community calls posted in the open — not buried in a department inbox.",
  },
  {
    name: "Store",
    color: "#312c66",
    text: "Authentic goods straight from the source: lamb, biltong, handcraft, wool — not curated for Instagram, made for life.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#0a0a0f] min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="telemetry text-[#9ca77e] mb-4">◦ THE MOVEMENT · BRITSTOWN, NORTHERN CAPE</p>
          <h1 className="text-hero mb-6">
            The Upper Karoo<br />
            <span style={{ color: "#f4c772" }}>was never empty.</span>
          </h1>
          <p className="text-[#9b968c] max-w-2xl text-lg leading-relaxed">
            It was full of people who knew each other&apos;s names, who fixed each other&apos;s tractors, who ordered hand-made quilts from the woman in Hanover. The network existed. We&apos;re just giving it a signal.
          </p>
        </motion.div>
      </section>

      {/* Gradient divider */}
      <div className="h-px w-full" style={{ background: "linear-gradient(90deg, transparent, #d9743a, transparent)" }} />

      {/* Story */}
      <section className="py-24 px-6 max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <p className="telemetry text-[#9b968c] mb-8">◦ HOW IT STARTED</p>
          <div className="space-y-6 text-[#9b968c] leading-relaxed text-[1.05rem]">
            <p>
              Louis van der Merwe grew up watching the Karoo shrink — not in size, but in connection. Young people left for cities not because there was nothing here, but because there was no way to find what was here. The plumber in Victoria West didn&apos;t know the contractor in Carnarvon needed him. The farmer with surplus lamb couldn&apos;t reach the restaurant in De Aar.
            </p>
            <p>
              Inter.X.tionsZA began as a conversation. It became a platform. Its purpose hasn&apos;t changed: make the invisible visible, make the disconnected connected, make the Upper Karoo&apos;s economy legible to itself.
            </p>
            <p>
              This is not a government project. It&apos;s not funded by a city. It was built by someone who lives here, for the people who live here.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Stats band */}
      <section className="py-16 border-t border-b border-white/[0.07]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <motion.div key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="text-center">
              <div className="stat-number mb-1">
                <AnimatedCounter target={stat.value} />{stat.suffix}
              </div>
              <p className="telemetry text-[#9b968c]">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Four Pillars */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <p className="telemetry text-[#9b968c] mb-12">◦ WHAT THE PLATFORM DOES</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PILLARS.map((pillar, i) => (
            <motion.div key={pillar.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="card-karoo p-6">
              <div className="w-2 h-8 rounded-full mb-4" style={{ background: pillar.color }} />
              <h3 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1.4rem", color: pillar.color }}
                className="mb-3">{pillar.name}</h3>
              <p className="text-[#9b968c] leading-relaxed">{pillar.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-24 px-6" style={{ background: "linear-gradient(180deg, #0a0a0f 0%, #13131b 100%)" }}>
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className="telemetry text-[#9b968c] mb-4">◦ MISSION</p>
              <p style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1.6rem", lineHeight: 1.2 }}
                className="text-[#f4f1ea]">
                To make the Upper Karoo&apos;s economy legible to itself and to the world.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
              <p className="telemetry text-[#9b968c] mb-4">◦ VISION</p>
              <p style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1.6rem", lineHeight: 1.2 }}
                className="text-[#f4f1ea]">
                A region where staying is as viable as leaving — because the connections are there.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Karoo context */}
      <section className="py-24 px-6 max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <p className="telemetry text-[#9b968c] mb-8">◦ WHERE WE ARE</p>
          <h2 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "2rem", letterSpacing: "-0.02em" }}
            className="text-[#f4f1ea] mb-6">The Upper Karoo: context</h2>
          <div className="space-y-5 text-[#9b968c] leading-relaxed">
            <p>The Upper Karoo is a semi-arid plateau in the Northern Cape, covering towns like Britstown, De Aar, Hanover, Victoria West, Richmond, and Hopetown — spread across hundreds of kilometres of open sky and red earth.</p>
            <p>It is not empty. It has 40,000+ residents across a dozen towns. It has sheep farms that have operated for a century. It has artisans, mechanics, nurses, teachers, and entrepreneurs who have built businesses without a marketplace to put them in.</p>
            <p>The region has deep connectivity challenges — distance, bandwidth, access. Inter.X.tionsZA is designed to work within those constraints: lightweight, fast-loading, mobile-first.</p>
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <h2 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 900, fontSize: "clamp(2rem,5vw,4rem)", color: "#f4c772" }}>
            Be part of the network.
          </h2>
          <p className="text-[#9b968c] mt-4 mb-8">List your business. Post an opportunity. Sell your goods. Tell your story.</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href="/auth/signup"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#d9743a] hover:bg-[#b05524] text-white rounded-xl font-medium transition-colors">
              Get listed →
            </Link>
            <Link href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/[0.07] hover:border-[#d9743a]/40 text-[#f4f1ea] rounded-xl font-medium transition-colors">
              Talk to Louis
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
