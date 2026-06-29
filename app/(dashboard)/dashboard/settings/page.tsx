"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";

export default function DashboardSettingsPage() {
  const [form, setForm] = useState({
    name: "Louis van der Merwe",
    email: "louis@interxtionsza.co.za",
    town: "Britstown",
    phone: "+27 (0)xx xxx xxxx",
    bio: "Founder of Inter.X.tionsZA — building the Upper Karoo's connectivity engine from Britstown.",
  });

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    toast.success("Settings saved", { description: "Your profile has been updated." });
  }

  return (
    <div className="p-6 lg:p-10 min-h-screen">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <p className="telemetry text-[#9b968c] mb-1">◦ ADMIN · ACCOUNT</p>
        <h1 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "2rem" }} className="text-[#f4f1ea] mb-8">Settings</h1>
      </motion.div>

      <div className="max-w-xl space-y-6">
        <form onSubmit={handleSave} className="card-karoo p-6 space-y-5">
          <p className="telemetry text-[#9b968c]">◦ PROFILE</p>
          {[
            { label: "Full Name", key: "name", type: "text" },
            { label: "Email", key: "email", type: "email" },
            { label: "Town", key: "town", type: "text" },
            { label: "Phone", key: "phone", type: "tel" },
          ].map(({ label, key, type }) => (
            <div key={key}>
              <label className="block telemetry text-[#9b968c] mb-2">◦ {label.toUpperCase()}</label>
              <input type={type} value={form[key as keyof typeof form]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                className="w-full px-4 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] focus:outline-none focus:border-[#d9743a]/50 transition-colors text-sm" />
            </div>
          ))}
          <div>
            <label className="block telemetry text-[#9b968c] mb-2">◦ BIO</label>
            <textarea rows={3} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="w-full px-4 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] focus:outline-none focus:border-[#d9743a]/50 transition-colors text-sm resize-none" />
          </div>
          <button type="submit"
            className="w-full py-3 bg-[#d9743a] hover:bg-[#b05524] text-white rounded-xl font-medium transition-colors">
            Save changes
          </button>
        </form>

        {/* Danger zone */}
        <div className="card-karoo p-6 border-red-500/10">
          <p className="telemetry text-red-400 mb-4">◦ DANGER ZONE</p>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#f4f1ea] font-medium">Delete account</p>
              <p className="text-xs text-[#9b968c]">This will remove your listing and all data permanently.</p>
            </div>
            <button onClick={() => toast.error("Contact Louis to delete your account.")}
              className="px-4 py-2 rounded-xl border border-red-500/20 text-red-400 hover:bg-red-500/10 text-sm transition-colors">
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
