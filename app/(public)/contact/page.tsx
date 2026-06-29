"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", town: "", message: "" });
  const [sending, setSending] = useState(false);
  const [activeTab, setActiveTab] = useState("interxtions");

  async function handleSubmit(e: React.FormEvent, business: string) {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSending(false);
    toast.success(`Message sent to ${business}`, {
      description: "They will get back to you within 24 hours.",
    });
    setForm({ name: "", email: "", town: "", message: "" });
  }

  return (
    <div className="bg-[#0a0a0f] min-h-screen">
      <Navbar />

      <section className="pt-32 pb-12 px-6 max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="telemetry text-[#9ca77e] mb-4">◦ BRITSTOWN, NORTHERN CAPE · 30.60°S 23.51°E</p>
          <h1 className="text-display mb-4">Get in touch.</h1>
          <p className="text-[#9b968c] max-w-xl">Questions, partnerships, listing enquiries, feedback. Louis reads every message personally.</p>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24">
        <Tabs defaultValue="interxtions" onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-12 bg-transparent gap-4">
            <TabsTrigger value="interxtions" className="data-[active]:bg-[#1b1b25] data-[active]:text-[#f4f1ea] px-6 py-3 rounded-full border border-white/[0.07] data-[active]:border-[#d9743a] text-[#9b968c]">
              Inter.X.tionsZA
            </TabsTrigger>
            <TabsTrigger value="buffels" className="data-[active]:bg-[#1b1b25] data-[active]:text-[#f4f1ea] px-6 py-3 rounded-full border border-white/[0.07] data-[active]:border-[#d9743a] text-[#9b968c]">
              Buffels Fragrances
            </TabsTrigger>
            <TabsTrigger value="jjs" className="data-[active]:bg-[#1b1b25] data-[active]:text-[#f4f1ea] px-6 py-3 rounded-full border border-white/[0.07] data-[active]:border-[#d9743a] text-[#9b968c]">
              JJ's Hair Salon
            </TabsTrigger>
          </TabsList>

          {/* Inter.X.tionsZA Tab */}
          <TabsContent value="interxtions" className="grid grid-cols-1 lg:grid-cols-2 gap-16 outline-none">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <form onSubmit={(e) => handleSubmit(e, "Inter.X.tionsZA")} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block telemetry text-[#9b968c] mb-2">◦ NAME *</label>
                    <input
                      required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] placeholder:text-[#9b968c] focus:outline-none focus:border-[#d9743a]/50 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block telemetry text-[#9b968c] mb-2">◦ TOWN</label>
                    <input
                      type="text" value={form.town} onChange={(e) => setForm({ ...form, town: e.target.value })}
                      className="w-full px-4 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] placeholder:text-[#9b968c] focus:outline-none focus:border-[#d9743a]/50 transition-colors"
                      placeholder="Your town"
                    />
                  </div>
                </div>
                <div>
                  <label className="block telemetry text-[#9b968c] mb-2">◦ EMAIL *</label>
                  <input
                    required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] placeholder:text-[#9b968c] focus:outline-none focus:border-[#d9743a]/50 transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block telemetry text-[#9b968c] mb-2">◦ MESSAGE *</label>
                  <textarea
                    required rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] placeholder:text-[#9b968c] focus:outline-none focus:border-[#d9743a]/50 transition-colors resize-none"
                    placeholder="What would you like to discuss with Louis?"
                  />
                </div>
                <button
                  type="submit" disabled={sending}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-[#d9743a] hover:bg-[#b05524] disabled:opacity-60 text-white rounded-xl font-medium transition-colors"
                >
                  {sending ? <span className="telemetry">TRANSMITTING...</span> : <><Send className="w-4 h-4" /> Send message</>}
                </button>
              </form>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="space-y-6">
              <div className="card-karoo p-6">
                <p className="telemetry text-[#9b968c] mb-4">◦ YOUR CONTACT</p>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#312c66] to-[#d9743a] flex items-center justify-center flex-shrink-0">
                    <span style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 900, fontSize: "1.4rem", color: "white" }}>L</span>
                  </div>
                  <div>
                    <p style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1.2rem" }} className="text-[#f4f1ea]">
                      Louis van der Merwe
                    </p>
                    <p className="text-sm text-[#9b968c]">Founder · Inter.X.tionsZA</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm text-[#9b968c]">
                    <MapPin className="w-4 h-4 text-[#d9743a] flex-shrink-0" /> Britstown, Northern Cape
                  </div>
                  <a href="mailto:louis@interxtionsza.co.za" className="flex items-center gap-3 text-sm text-[#9b968c] hover:text-[#f4f1ea] transition-colors">
                    <Mail className="w-4 h-4 text-[#d9743a]" /> louis@interxtionsza.co.za
                  </a>
                </div>
              </div>
            </motion.div>
          </TabsContent>

          {/* Buffels Fragrances Tab */}
          <TabsContent value="buffels" className="grid grid-cols-1 lg:grid-cols-2 gap-16 outline-none">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <form onSubmit={(e) => handleSubmit(e, "Buffels Fragrances")} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block telemetry text-[#9b968c] mb-2">◦ NAME *</label>
                    <input
                      required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] placeholder:text-[#9b968c] focus:outline-none focus:border-[#d9743a]/50 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block telemetry text-[#9b968c] mb-2">◦ TOWN</label>
                    <input
                      type="text" value={form.town} onChange={(e) => setForm({ ...form, town: e.target.value })}
                      className="w-full px-4 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] placeholder:text-[#9b968c] focus:outline-none focus:border-[#d9743a]/50 transition-colors"
                      placeholder="Your town"
                    />
                  </div>
                </div>
                <div>
                  <label className="block telemetry text-[#9b968c] mb-2">◦ EMAIL *</label>
                  <input
                    required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] placeholder:text-[#9b968c] focus:outline-none focus:border-[#d9743a]/50 transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block telemetry text-[#9b968c] mb-2">◦ INQUIRY *</label>
                  <textarea
                    required rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] placeholder:text-[#9b968c] focus:outline-none focus:border-[#d9743a]/50 transition-colors resize-none"
                    placeholder="Looking for a custom scent or wholesale order?"
                  />
                </div>
                <button
                  type="submit" disabled={sending}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-[#d9743a] hover:bg-[#b05524] disabled:opacity-60 text-white rounded-xl font-medium transition-colors"
                >
                  {sending ? <span className="telemetry">TRANSMITTING...</span> : <><Send className="w-4 h-4" /> Send message</>}
                </button>
              </form>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="space-y-6">
              <div className="card-karoo p-6">
                <p className="telemetry text-[#9b968c] mb-4">◦ YOUR CONTACT</p>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                    <img src="/img/biz-image-4.jpeg" alt="Buffels Fragrances" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1.2rem" }} className="text-[#f4f1ea]">
                      Buffels Fragrances
                    </p>
                    <p className="text-sm text-[#9b968c]">Artisan Perfumery</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm text-[#9b968c]">
                    <MapPin className="w-4 h-4 text-[#d9743a] flex-shrink-0" /> De Aar, Northern Cape
                  </div>
                  <a href="mailto:hello@buffelsfragrances.co.za" className="flex items-center gap-3 text-sm text-[#9b968c] hover:text-[#f4f1ea] transition-colors">
                    <Mail className="w-4 h-4 text-[#d9743a]" /> hello@buffelsfragrances.co.za
                  </a>
                </div>
              </div>
            </motion.div>
          </TabsContent>

          {/* JJ's Hair Salon Tab */}
          <TabsContent value="jjs" className="grid grid-cols-1 lg:grid-cols-2 gap-16 outline-none">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <form onSubmit={(e) => handleSubmit(e, "JJ's Hair Salon")} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block telemetry text-[#9b968c] mb-2">◦ NAME *</label>
                    <input
                      required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] placeholder:text-[#9b968c] focus:outline-none focus:border-[#d9743a]/50 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block telemetry text-[#9b968c] mb-2">◦ PHONE</label>
                    <input
                      type="text" value={form.town} onChange={(e) => setForm({ ...form, town: e.target.value })}
                      className="w-full px-4 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] placeholder:text-[#9b968c] focus:outline-none focus:border-[#d9743a]/50 transition-colors"
                      placeholder="Your phone number"
                    />
                  </div>
                </div>
                <div>
                  <label className="block telemetry text-[#9b968c] mb-2">◦ EMAIL *</label>
                  <input
                    required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] placeholder:text-[#9b968c] focus:outline-none focus:border-[#d9743a]/50 transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block telemetry text-[#9b968c] mb-2">◦ BOOKING REQUEST *</label>
                  <textarea
                    required rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1b1b25] border border-white/[0.07] rounded-xl text-[#f4f1ea] placeholder:text-[#9b968c] focus:outline-none focus:border-[#d9743a]/50 transition-colors resize-none"
                    placeholder="What service are you looking for and when?"
                  />
                </div>
                <button
                  type="submit" disabled={sending}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-[#d9743a] hover:bg-[#b05524] disabled:opacity-60 text-white rounded-xl font-medium transition-colors"
                >
                  {sending ? <span className="telemetry">TRANSMITTING...</span> : <><Send className="w-4 h-4" /> Request Appointment</>}
                </button>
              </form>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="space-y-6">
              <div className="card-karoo p-6">
                <p className="telemetry text-[#9b968c] mb-4">◦ YOUR CONTACT</p>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                    <img src="/img/biz-image-7.jpeg" alt="JJ's Hair Salon" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1.2rem" }} className="text-[#f4f1ea]">
                      JJ's Hair Salon
                    </p>
                    <p className="text-sm text-[#9b968c]">Premium Styling & Care</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm text-[#9b968c]">
                    <MapPin className="w-4 h-4 text-[#d9743a] flex-shrink-0" /> Carnarvon, Northern Cape
                  </div>
                  <a href="mailto:appointments@jjshairsalon.co.za" className="flex items-center gap-3 text-sm text-[#9b968c] hover:text-[#f4f1ea] transition-colors">
                    <Mail className="w-4 h-4 text-[#d9743a]" /> appointments@jjshairsalon.co.za
                  </a>
                </div>
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </section>

      <Footer />
    </div>
  );
}
