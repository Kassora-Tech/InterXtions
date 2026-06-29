"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    toast.info("Auth integration coming soon", { description: "Connect Supabase to enable sign-in." });
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#0a0a0f]">
      {/* Night plate */}
      <div className="hidden lg:flex flex-col justify-between p-12 relative overflow-hidden"
        style={{ background: "linear-gradient(180deg, #0a0a0f 0%, #13131b 60%, #1b1b25 100%)" }}>
        {/* Stars */}
        <div className="absolute inset-0">
          {Array.from({ length: 60 }).map((_, i) => (
            <div key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: Math.random() > 0.8 ? "2px" : "1px",
                height: Math.random() > 0.8 ? "2px" : "1px",
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: 0.2 + Math.random() * 0.6,
              }}
            />
          ))}
        </div>
        {/* Gradient horizon */}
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
          <p className="telemetry text-[#9b968c] mb-4">◦ 30.60°S 23.51°E · BRITSTOWN</p>
          <h2 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "2.5rem", lineHeight: 1.1 }}
            className="text-[#f4f1ea] mb-4">
            The Upper Karoo&apos;s<br />
            <span style={{ color: "#f4c772" }}>connectivity engine.</span>
          </h2>
          <p className="text-[#9b968c]">Sign in to manage your listing, check enquiries, and grow your reach across the region.</p>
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
            Sign in
          </h1>
          <p className="text-[#9b968c] mb-8 text-sm">Welcome back to the network.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block telemetry text-[#9b968c] mb-2">◦ EMAIL</label>
              <input
                required type="email" value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] placeholder:text-[#9b968c] focus:outline-none focus:border-[#d9743a]/50 transition-colors"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block telemetry text-[#9b968c]">◦ PASSWORD</label>
                <Link href="/auth/forgot-password" className="telemetry text-[#9b968c] hover:text-[#f4f1ea] transition-colors">FORGOT?</Link>
              </div>
              <div className="relative">
                <input
                  required type={showPw ? "text" : "password"} value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-4 pr-12 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] placeholder:text-[#9b968c] focus:outline-none focus:border-[#d9743a]/50 transition-colors"
                  placeholder="••••••••"
                />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9b968c] hover:text-[#f4f1ea] transition-colors">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="w-full py-3 bg-[#d9743a] hover:bg-[#b05524] disabled:opacity-60 text-white rounded-xl font-medium transition-colors">
              {loading ? <span className="telemetry">AUTHENTICATING...</span> : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-sm text-[#9b968c] text-center">
            Not yet on the network?{" "}
            <Link href="/auth/signup" className="text-[#d9743a] hover:text-[#f0944e] transition-colors">
              Create your listing
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
