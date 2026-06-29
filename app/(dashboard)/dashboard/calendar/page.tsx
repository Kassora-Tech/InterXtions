"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const DEMO_EVENTS = [
  { day: 3, title: "Britstown Market Day", color: "#d9743a" },
  { day: 7, title: "De Aar Business Forum", color: "#f4c772" },
  { day: 12, title: "Karoo Wool Auction", color: "#9ca77e" },
  { day: 18, title: "Victoria West Heritage Day", color: "#312c66" },
  { day: 22, title: "Regional Network Meeting", color: "#d9743a" },
  { day: 28, title: "Carnarvon Food Festival", color: "#f4c772" },
];

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function DashboardCalendarPage() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  function prev() {
    if (month === 0) { setYear(y => y - 1); setMonth(11); }
    else setMonth(m => m - 1);
  }
  function next() {
    if (month === 11) { setYear(y => y + 1); setMonth(0); }
    else setMonth(m => m + 1);
  }

  const cells: (number | null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="p-6 lg:p-10 min-h-screen">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <p className="telemetry text-[#9b968c] mb-1">◦ ADMIN · EVENTS CALENDAR</p>
        <h1 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "2rem" }} className="text-[#f4f1ea] mb-8">Calendar</h1>
      </motion.div>

      <div className="card-karoo p-6 max-w-3xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1.4rem" }} className="text-[#f4f1ea]">
            {MONTHS[month]} {year}
          </h2>
          <div className="flex gap-2">
            <button onClick={prev} className="w-8 h-8 rounded-lg border border-white/[0.07] flex items-center justify-center text-[#9b968c] hover:text-[#f4f1ea] transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={next} className="w-8 h-8 rounded-lg border border-white/[0.07] flex items-center justify-center text-[#9b968c] hover:text-[#f4f1ea] transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Day labels */}
        <div className="grid grid-cols-7 mb-2">
          {DAYS.map((d) => (
            <div key={d} className="text-center py-2">
              <span style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.1em" }} className="text-[#9b968c]">{d}</span>
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {cells.map((day, i) => {
            const event = day ? DEMO_EVENTS.find((e) => e.day === day) : null;
            const isToday = day === now.getDate() && month === now.getMonth() && year === now.getFullYear();
            return (
              <div key={i}
                className={`min-h-[52px] rounded-xl p-1.5 relative transition-colors ${
                  day ? "hover:bg-white/[0.03] cursor-pointer" : ""
                } ${isToday ? "border border-[#d9743a]/40 bg-[#d9743a]/05" : ""}`}>
                {day && (
                  <>
                    <p className={`text-xs font-medium ${isToday ? "text-[#d9743a]" : "text-[#9b968c]"}`}
                      style={{ fontFamily: "Geist Mono, monospace" }}>{day}</p>
                    {event && (
                      <div className="mt-1 px-1.5 py-0.5 rounded-md text-white truncate"
                        style={{ background: `${event.color}22`, borderLeft: `2px solid ${event.color}`, fontSize: "0.5rem", fontFamily: "Geist Mono, monospace", letterSpacing: "0.06em" }}>
                        {event.title}
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
