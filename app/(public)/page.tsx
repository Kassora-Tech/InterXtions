"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Briefcase, MapPin, Rss, Users, Zap } from "lucide-react";
import { AnimatedCounter } from "@/components/effects/AnimatedCounter";
import { KarooMap } from "@/components/effects/KarooMap";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BUSINESSES, BLOG_POSTS } from "@/lib/seed";

const PILLARS = [
  {
    icon: Briefcase,
    label: "Service Exchange",
    eyebrow: "01 · Services",
    blurb: "Show the region what you do best.",
    href: "/services",
    accent: "#b07050",
    bg: "rgba(176,112,80,0.06)",
  },
  {
    icon: MapPin,
    label: "Business Discovery",
    eyebrow: "02 · Directory",
    blurb: "Find trusted partners, suppliers and collaborators nearby.",
    href: "/directory",
    accent: "#c9a86c",
    bg: "rgba(201,168,108,0.08)",
  },
  {
    icon: Zap,
    label: "Opportunity Board",
    eyebrow: "03 · Opportunities",
    blurb: "Jobs, tenders and projects, shared in the open.",
    href: "/opportunities",
    accent: "#9aaa88",
    bg: "rgba(154,170,136,0.08)",
  },
  {
    icon: Rss,
    label: "Regional Storytelling",
    eyebrow: "04 · Stories",
    blurb: "The people and ideas shaping the Upper Karoo.",
    href: "/blog",
    accent: "#d4a090",
    bg: "rgba(212,160,144,0.08)",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Create your listing",
    body: "Set up your business profile in minutes. Tell the Karoo what you do, where you are, and what you offer.",
  },
  {
    num: "02",
    title: "Connect with the network",
    body: "Your listing appears on the map, in the directory, and in search results across the region. People find you.",
  },
  {
    num: "03",
    title: "Grow in the open",
    body: "Post opportunities, sell products, share your story. The platform works while you work.",
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#faf8f4] min-h-screen">
      <Navbar />

      {/* ─── HERO ─── */}
      <section className="relative min-h-dvh flex flex-col justify-center overflow-hidden">
        {/* Warm ambient background */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse 80% 60% at 75% 30%, rgba(212,160,144,0.22), transparent 60%),
                radial-gradient(ellipse 60% 70% at 20% 70%, rgba(212,184,150,0.18), transparent 55%),
                radial-gradient(ellipse 50% 50% at 50% 10%, rgba(232,196,176,0.15), transparent 50%),
                #faf8f4
              `,
            }}
          />
          {/* Soft petal shapes */}
          <div
            className="absolute top-16 right-[8%] w-64 h-64 rounded-full opacity-30 animate-drift"
            style={{ background: "radial-gradient(circle, rgba(212,160,144,0.4), transparent 70%)" }}
          />
          <div
            className="absolute bottom-20 left-[5%] w-48 h-48 rounded-full opacity-20"
            style={{ background: "radial-gradient(circle, rgba(201,168,108,0.5), transparent 70%)", animationDelay: "2s" }}
          />
        </div>

        {/* Linen grid */}
        <div className="absolute inset-0 bg-linen opacity-60" />

        {/* Hero content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-3 mb-10"
          >
            <div className="h-px w-8 bg-[#b07050]" />
            <p
              style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.65rem", letterSpacing: "0.2em" }}
              className="text-[#8a7968] uppercase"
            >
              Northern Cape · South Africa
            </p>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="text-hero mb-8 max-w-4xl text-[#2c2218]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            The Upper Karoo&apos;s
            <br />
            <span style={{ color: "#b07050" }}>Connectivity</span>{" "}
            Engine
          </motion.h1>

          <motion.p
            className="text-[#8a7968] text-lg max-w-xl mb-12 leading-relaxed"
            style={{ fontFamily: "Jost, sans-serif", fontWeight: 300 }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Find people, find work, find each other — and grow together,
            right here in the Northern Cape. No big‑city detour required.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap gap-4 mb-16"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65 }}
          >
            <Link
              href="/auth/signup"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#2c2218] hover:bg-[#b07050] text-[#faf8f4] rounded-full text-sm font-medium transition-all duration-300 hover:shadow-[0_8px_32px_rgba(176,112,80,0.35)] hover:-translate-y-0.5"
              style={{ fontFamily: "Jost, sans-serif", letterSpacing: "0.06em" }}
            >
              List your business <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/directory"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-[rgba(44,34,24,0.2)] text-[#2c2218] hover:border-[#b07050] hover:text-[#b07050] rounded-full text-sm font-medium transition-all duration-300"
              style={{ fontFamily: "Jost, sans-serif", letterSpacing: "0.06em" }}
            >
              Explore the network
            </Link>
          </motion.div>

          {/* Live counters */}
          <motion.div
            className="flex flex-wrap gap-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.85 }}
          >
            {[
              { label: "Members", value: 142 },
              { label: "Towns", value: 9 },
              { label: "Services live", value: 38 },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span
                  style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 300, fontSize: "2.25rem", color: "#b07050", letterSpacing: "-0.01em", lineHeight: 1 }}
                >
                  <AnimatedCounter target={stat.value} />
                </span>
                <span
                  style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.18em" }}
                  className="text-[#8a7968] uppercase mt-1.5"
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-[#b07050]/40" />
        </motion.div>
      </section>

      {/* ─── HORIZON DIVIDER ─── */}
      <div className="horizon" />

      {/* ─── WHAT THIS IS ─── */}
      <section className="py-24 lg:py-32 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-[#b07050]" />
            <p
              style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.65rem", letterSpacing: "0.2em" }}
              className="text-[#8a7968] uppercase"
            >
              One Platform · Four Ways to Connect
            </p>
          </div>
          <h2 className="text-display mb-6 text-[#2c2218]">
            More than a marketplace.
            <br />
            <em>A movement.</em>
          </h2>
          <p className="text-[#8a7968] text-lg leading-relaxed" style={{ fontFamily: "Jost, sans-serif", fontWeight: 300 }}>
            Inter.X.tionsZA is a multi‑layered interaction ecosystem built for
            the Northern Cape — a space where skills, services, products, and
            opportunities circulate freely. Built for a new generation of
            rural and small‑town entrepreneurs who want visibility, credibility,
            and connection without leaving their communities.
          </p>
        </motion.div>
      </section>

      {/* ─── FOUR PILLARS ─── */}
      <section className="pb-24 lg:pb-32 bg-linen">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PILLARS.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  <Link href={p.href} className="block h-full group">
                    <div className="card-warm p-8 h-full flex flex-col gap-4">
                      <div
                        className="w-11 h-11 rounded-full flex items-center justify-center"
                        style={{ background: p.bg }}
                      >
                        <Icon
                          className="w-5 h-5"
                          style={{ color: p.accent }}
                          strokeWidth={1.5}
                        />
                      </div>
                      <div>
                        <p
                          style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.18em" }}
                          className="text-[#8a7968] uppercase mb-2"
                        >
                          {p.eyebrow}
                        </p>
                        <h3
                          style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 500, fontSize: "1.5rem" }}
                          className="text-[#2c2218] mb-2"
                        >
                          {p.label}
                        </h3>
                        <p className="text-[#8a7968] text-sm leading-relaxed" style={{ fontFamily: "Jost, sans-serif" }}>
                          {p.blurb}
                        </p>
                      </div>
                      <div className="mt-auto flex items-center gap-1.5 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200" style={{ color: p.accent }}>
                        Explore <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-14"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#b07050]" />
              <p
                style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.65rem", letterSpacing: "0.2em" }}
                className="text-[#8a7968] uppercase"
              >
                How it works
              </p>
            </div>
            <h2 className="text-display text-[#2c2218]">Three steps to the network</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative"
              >
                {i < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-full w-full h-px bg-gradient-to-r from-[rgba(176,112,80,0.3)] to-transparent z-0" />
                )}
                <div className="relative z-10">
                  <span
                    style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 300, fontSize: "3.5rem", color: "rgba(176,112,80,0.15)", letterSpacing: "-0.02em", display: "block", lineHeight: 1, marginBottom: "1rem" }}
                  >
                    {step.num}
                  </span>
                  <h3
                    style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 600, fontSize: "1.3rem" }}
                    className="text-[#2c2218] mb-3"
                  >
                    {step.title}
                  </h3>
                  <p className="text-[#8a7968] text-sm leading-relaxed" style={{ fontFamily: "Jost, sans-serif", fontWeight: 300 }}>
                    {step.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="horizon" />

      {/* ─── FEATURED BUSINESSES SHOWCASE ─── */}
      <section className="py-24 overflow-hidden bg-[#f5f0ea]">
        <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#b07050]" />
            <p
              style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.65rem", letterSpacing: "0.2em" }}
              className="text-[#8a7968] uppercase"
            >
              Featured Partners
            </p>
            <div className="h-px w-8 bg-[#b07050]" />
          </div>
          <h2 className="text-display text-[#2c2218]">The best of the Karoo</h2>
        </div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BUSINESSES.slice(0, 3).map((b, i) => (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <Link href={`/directory/${b.slug}`}>
                  <div className="card-warm overflow-hidden h-full flex flex-col hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <div className="h-56 relative overflow-hidden bg-[#ede7de]">
                      <img 
                        src={b.avatar} 
                        alt={b.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                        <span className="px-3 py-1 bg-[#b07050] text-white text-xs font-semibold rounded-full" style={{ fontFamily: "Jost, sans-serif" }}>
                          {b.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <h4
                          style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 700, fontSize: "1.4rem" }}
                          className="text-[#2c2218]"
                        >
                          {b.name}
                        </h4>
                        <div className="flex items-center gap-1 text-[#b07050]">
                           <MapPin className="w-4 h-4" />
                           <span className="text-xs font-medium" style={{ fontFamily: "Jost, sans-serif" }}>{b.town}</span>
                        </div>
                      </div>
                      <p className="text-[#8a7968] text-sm leading-relaxed mb-4 flex-1" style={{ fontFamily: "Jost, sans-serif", fontWeight: 300 }}>
                        {b.blurb}
                      </p>
                      <div className="pt-4 border-t border-[rgba(44,34,24,0.07)] flex items-center justify-between">
                        <p
                          style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.14em" }}
                          className="text-[#8a7968] uppercase"
                        >
                          {b.rating} ★ ({b.reviewCount} reviews)
                        </p>
                        <span className="text-[#b07050] text-sm font-medium flex items-center gap-1" style={{ fontFamily: "Jost, sans-serif" }}>
                          View Profile <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── LATEST STORIES ─── */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="h-px w-8 bg-[#b07050]" />
                <p
                  style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.65rem", letterSpacing: "0.2em" }}
                  className="text-[#8a7968] uppercase"
                >
                  Regional Storytelling
                </p>
              </div>
              <h2 className="text-display text-[#2c2218]">Latest stories</h2>
            </div>
            <Link
              href="/blog"
              className="hidden md:flex items-center gap-1.5 text-[#b07050] text-sm font-medium hover:gap-2.5 transition-all duration-200"
              style={{ fontFamily: "Jost, sans-serif" }}
            >
              All stories <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <Link href={`/blog/${post.slug}`} className="block h-full group">
                  <div className="card-warm overflow-hidden h-full flex flex-col">
                    <div className="h-44 bg-[#ede7de] relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-[rgba(212,160,144,0.3)] to-[rgba(201,168,108,0.2)]" />
                      <div className="absolute bottom-3 left-3">
                        <span
                          style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.14em" }}
                          className="text-[#8a7968] uppercase"
                        >
                          {post.readingTime} min read
                        </span>
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-1 gap-3">
                      <div className="flex gap-2 flex-wrap">
                        {post.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="text-[0.58rem] px-2.5 py-0.5 rounded-full bg-[#f5f0ea] text-[#8a7968] border border-[rgba(44,34,24,0.07)]"
                            style={{ fontFamily: "Geist Mono, monospace", letterSpacing: "0.1em" }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3
                        style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 600, fontSize: "1.2rem" }}
                        className="text-[#2c2218] group-hover:text-[#b07050] transition-colors duration-200"
                      >
                        {post.title}
                      </h3>
                      <p className="text-[#8a7968] text-sm leading-relaxed line-clamp-2 flex-1" style={{ fontFamily: "Jost, sans-serif", fontWeight: 300 }}>
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between pt-2 border-t border-[rgba(44,34,24,0.07)]">
                        <p className="text-[#8a7968] text-xs" style={{ fontFamily: "Jost, sans-serif" }}>
                          {post.author} · {post.authorTown}
                        </p>
                        <p
                          style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem" }}
                          className="text-[#8a7968]"
                        >
                          {new Date(post.publishedAt).toLocaleDateString("en-ZA", { day: "numeric", month: "short" })}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── KAROO MAP ─── */}
      <section className="py-24 lg:py-32 bg-[#f5f0ea]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="h-px w-8 bg-[#b07050]" />
              <p
                style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.65rem", letterSpacing: "0.2em" }}
                className="text-[#8a7968] uppercase"
              >
                The Network Map
              </p>
            </div>
            <h2 className="text-display text-[#2c2218]">The Upper Karoo, connected</h2>
          </motion.div>
          <KarooMap />
        </div>
      </section>

      {/* ─── STATS BAND ─── */}
      <div className="horizon" />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: 142, suffix: "+", label: "Members" },
              { value: 12, suffix: "", label: "Towns covered" },
              { value: 38, suffix: "", label: "Active services" },
              { value: 89, suffix: "+", label: "Connections made" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="text-center"
              >
                <p className="stat-number">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
                <p
                  style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.18em" }}
                  className="text-[#8a7968] uppercase mt-2"
                >
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <div className="horizon" />

      {/* ─── JOIN CTA ─── */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        {/* Warm ambient blush background */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 80% 70% at 50% 50%, rgba(212,160,144,0.18), transparent 65%),
              radial-gradient(ellipse 50% 50% at 20% 30%, rgba(201,168,108,0.12), transparent 55%),
              #faf8f4
            `,
          }}
        />
        <div className="absolute inset-0 bg-linen opacity-40" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px w-8 bg-[#b07050]" />
              <p
                style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.65rem", letterSpacing: "0.2em" }}
                className="text-[#8a7968] uppercase"
              >
                Join the Network
              </p>
              <div className="h-px w-8 bg-[#b07050]" />
            </div>
            <h2 className="text-display mb-5 max-w-2xl mx-auto text-[#2c2218]">
              Your corner of the Karoo is open for business.{" "}
              <em style={{ color: "#b07050" }}>Put it on the map.</em>
            </h2>
            <p className="text-[#8a7968] mb-10 max-w-xl mx-auto" style={{ fontFamily: "Jost, sans-serif", fontWeight: 300 }}>
              Join 142 businesses and professionals already visible, connected,
              and growing across the Northern Cape.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/auth/signup"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#2c2218] hover:bg-[#b07050] text-[#faf8f4] rounded-full text-sm font-medium transition-all duration-300 hover:shadow-[0_8px_40px_rgba(176,112,80,0.35)] hover:-translate-y-0.5"
                style={{ fontFamily: "Jost, sans-serif", letterSpacing: "0.06em" }}
              >
                List your business <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/directory"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-[rgba(44,34,24,0.2)] text-[#2c2218] hover:border-[#b07050] hover:text-[#b07050] rounded-full text-sm font-medium transition-all duration-300"
                style={{ fontFamily: "Jost, sans-serif", letterSpacing: "0.06em" }}
              >
                Browse the directory
              </Link>
            </div>
            <p
              className="mt-12 text-[#8a7968]"
              style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: "1.1rem", fontStyle: "italic" }}
            >
              Welcome · Wamkelekile · Welkom
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
