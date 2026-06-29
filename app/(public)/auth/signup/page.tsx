"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

const TOWNS = ["Britstown", "De Aar", "Hanover", "Victoria West", "Richmond", "Hopetown", "Carnarvon", "Williston", "Vosburg", "Petrusville", "Other"];

export default function SignupPage() {
  const [form, setForm] = useState({ name: "", email: "", town: "", business: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    toast.success("Welcome to the network!", { description: "Connect Supabase to complete registration." });
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#0a0a0f]">
      {/* Night plate */}
      <div className="hidden lg:flex flex-col justify-between p-12 relative overflow-hidden"
        style={{ background: "linear-gradient(180deg, #0a0a0f 0%, #13131b 60%, #1b1b25 100%)" }}>
        <div className="absolute inset-0">
          {Array.from({ length: 60 }).map((_, i) => (
            <div key={i} className="absolute rounded-full bg-white"
              style={{
                width: Math.random() > 0.8 ? "2px" : "1px",
                height: Math.random() > 0.8 ? "2px" : "1px",
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: 0.2 + Math.random() * 0.6,
              }} />
          ))}
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-48"
          style={{ background: "linear-gradient(0deg, #d9743a08, transparent)" }} />
        <div>
          <Link href="/" className="inline-flex items-center gap-2">
            <span style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 900, fontSize: "1.4rem", color: "#f4f1ea" }}>
              INTER<span style={{ color: "#d9743a" }}>·X·</span>TIONSZA
            </span>
          </Link>
        </div>
        <div>
          <p className="telemetry text-[#9b968c] mb-4">◦ PUT YOUR BUSINESS ON THE MAP</p>
          <h2 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "2.5rem", lineHeight: 1.1 }}
            className="text-[#f4f1ea] mb-4">
            Every business<br />
            <span style={{ color: "#f4c772" }}>is a node of light.</span>
          </h2>
          <p className="text-[#9b968c]">Join 142 businesses and professionals already visible to the region. Free to list, pay only when you grow.</p>
        </div>
        <p className="telemetry text-[#9b968c]">◦ 142 MEMBERS · 9 TOWNS · 38 SERVICES LIVE</p>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center p-8 lg:p-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Link href="/" className="inline-flex items-center gap-2">
              <span style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 900, fontSize: "1.2rem", color: "#f4f1ea" }}>
                INTER<span style={{ color: "#d9743a" }}>·X·</span>TIONSZA
              </span>
            </Link>
          </div>

          <h1 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "2rem" }} className="text-[#f4f1ea] mb-2">
            Join the network
          </h1>
          <p className="text-[#9b968c] mb-8 text-sm">Get your business on the Upper Karoo map.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block telemetry text-[#9b968c] mb-2">◦ FULL NAME *</label>
              <input required type="text" value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] placeholder:text-[#9b968c] focus:outline-none focus:border-[#d9743a]/50 transition-colors"
                placeholder="Your full name" />
            </div>
            <div>
              <label className="block telemetry text-[#9b968c] mb-2">◦ EMAIL *</label>
              <input required type="email" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] placeholder:text-[#9b968c] focus:outline-none focus:border-[#d9743a]/50 transition-colors"
                placeholder="you@example.com" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block telemetry text-[#9b968c] mb-2">◦ YOUR TOWN</label>
                <select value={form.town} onChange={(e) => setForm({ ...form, town: e.target.value })}
                  className="w-full px-4 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] focus:outline-none focus:border-[#d9743a]/50 transition-colors">
                  <option value="">Select town</option>
                  {TOWNS.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block telemetry text-[#9b968c] mb-2">◦ BUSINESS NAME</label>
                <input type="text" value={form.business}
                  onChange={(e) => setForm({ ...form, business: e.target.value })}
                  className="w-full px-4 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] placeholder:text-[#9b968c] focus:outline-none focus:border-[#d9743a]/50 transition-colors"
                  placeholder="Optional" />
              </div>
            </div>
            <div>
              <label className="block telemetry text-[#9b968c] mb-2">◦ PASSWORD *</label>
              <div className="relative">
                <input required type={showPw ? "text" : "password"} value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full pl-4 pr-12 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] placeholder:text-[#9b968c] focus:outline-none focus:border-[#d9743a]/50 transition-colors"
                  placeholder="At least 8 characters" />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9b968c] hover:text-[#f4f1ea] transition-colors">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="w-full py-3 bg-[#d9743a] hover:bg-[#b05524] disabled:opacity-60 text-white rounded-xl font-medium transition-colors">
              {loading ? <span className="telemetry">REGISTERING...</span> : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-sm text-[#9b968c] text-center">
            Already a member?{" "}
            <Link href="/auth/login" className="text-[#d9743a] hover:text-[#f0944e] transition-colors">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
