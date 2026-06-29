"use client";

import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from "recharts";
import { REPORT_DATA } from "@/lib/seed";

const CUSTOM_TOOLTIP_STYLE = {
  backgroundColor: "#13131b",
  border: "1px solid rgba(255,255,255,0.07)",
  borderRadius: "12px",
  color: "#f4f1ea",
  fontFamily: "Geist Mono, monospace",
  fontSize: "0.7rem",
};

export default function DashboardReportsPage() {
  return (
    <div className="p-6 lg:p-10 min-h-screen">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <p className="telemetry text-[#9b968c] mb-1">◦ ANALYTICS · PLATFORM HEALTH</p>
        <h1 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "2rem" }} className="text-[#f4f1ea] mb-8">
          Reports
        </h1>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Views by month */}
        <div className="card-karoo p-6">
          <p className="telemetry text-[#9b968c] mb-5">◦ PAGE VIEWS BY MONTH</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={REPORT_DATA.views} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: "#9b968c", fontSize: 10, fontFamily: "Geist Mono, monospace" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#9b968c", fontSize: 10, fontFamily: "Geist Mono, monospace" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} cursor={{ fill: "rgba(217,116,58,0.06)" }} />
              <Bar dataKey="views" fill="#d9743a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Enquiries by source */}
        <div className="card-karoo p-6">
          <p className="telemetry text-[#9b968c] mb-5">◦ ENQUIRIES BY SOURCE</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={REPORT_DATA.enquiries} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="source" tick={{ fill: "#9b968c", fontSize: 10, fontFamily: "Geist Mono, monospace" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#9b968c", fontSize: 10, fontFamily: "Geist Mono, monospace" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} />
              <Bar dataKey="count" fill="#f4c772" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Members by town */}
        <div className="card-karoo p-6">
          <p className="telemetry text-[#9b968c] mb-5">◦ MEMBERS BY TOWN</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={REPORT_DATA.topTowns} layout="vertical" margin={{ top: 0, right: 0, left: 20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis type="number" tick={{ fill: "#9b968c", fontSize: 10, fontFamily: "Geist Mono, monospace" }} axisLine={false} tickLine={false} />
              <YAxis dataKey="town" type="category" tick={{ fill: "#9b968c", fontSize: 10, fontFamily: "Geist Mono, monospace" }} axisLine={false} tickLine={false} width={70} />
              <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} cursor={{ fill: "rgba(217,116,58,0.06)" }} />
              <Bar dataKey="count" fill="#9ca77e" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Categories */}
        <div className="card-karoo p-6">
          <p className="telemetry text-[#9b968c] mb-5">◦ LISTINGS BY CATEGORY</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={REPORT_DATA.categories} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="name" tick={{ fill: "#9b968c", fontSize: 10, fontFamily: "Geist Mono, monospace" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#9b968c", fontSize: 10, fontFamily: "Geist Mono, monospace" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} />
              <Bar dataKey="value" fill="#312c66" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
