"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Send } from "lucide-react";
import { toast } from "sonner";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSent(true);
    toast.success("Reset link sent", { description: "Check your inbox — it may take a few minutes." });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0f] px-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-md">
        <Link href="/auth/login" className="inline-flex items-center gap-1.5 text-sm text-[#9b968c] hover:text-[#f4f1ea] transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to sign in
        </Link>
        <h1 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "2rem" }} className="text-[#f4f1ea] mb-2">
          Reset password
        </h1>
        <p className="text-[#9b968c] mb-8 text-sm">We&apos;ll send a reset link to your email address.</p>

        {!sent ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block telemetry text-[#9b968c] mb-2">◦ EMAIL</label>
              <input required type="email" value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] placeholder:text-[#9b968c] focus:outline-none focus:border-[#d9743a]/50 transition-colors"
                placeholder="you@example.com" />
            </div>
            <button type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 bg-[#d9743a] hover:bg-[#b05524] disabled:opacity-60 text-white rounded-xl font-medium transition-colors">
              {loading ? <span className="telemetry">SENDING...</span> : <><Send className="w-4 h-4" /> Send reset link</>}
            </button>
          </form>
        ) : (
          <div className="card-karoo p-6 text-center">
            <p className="text-[#9ca77e] mb-2">◦ Link sent</p>
            <p className="text-[#9b968c]">Check your inbox at <span className="text-[#f4f1ea]">{email}</span></p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
