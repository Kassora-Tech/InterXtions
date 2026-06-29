"use client";

import { motion } from "framer-motion";
import { FileText, Download, Upload } from "lucide-react";
import { toast } from "sonner";

const DEMO_DOCS = [
  { name: "Membership Agreement.pdf", size: "142 KB", date: "2025-01-10", type: "Legal" },
  { name: "Rate Card 2025.pdf", size: "88 KB", date: "2025-01-15", type: "Finance" },
  { name: "Brand Guidelines.pdf", size: "3.2 MB", date: "2025-02-01", type: "Brand" },
  { name: "Vendor Onboarding Checklist.docx", size: "54 KB", date: "2025-02-14", type: "Operations" },
  { name: "Q1 2025 Report.pdf", size: "210 KB", date: "2025-04-01", type: "Reports" },
];

export default function DashboardDocumentsPage() {
  return (
    <div className="p-6 lg:p-10 min-h-screen">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="telemetry text-[#9b968c] mb-1">◦ ADMIN · DOCUMENTS</p>
            <h1 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "2rem" }} className="text-[#f4f1ea]">Documents</h1>
          </div>
          <button onClick={() => toast.info("Upload with react-dropzone — coming soon")}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#d9743a] hover:bg-[#b05524] text-white rounded-xl text-sm font-medium transition-colors">
            <Upload className="w-4 h-4" /> Upload
          </button>
        </div>
      </motion.div>

      <div className="card-karoo overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.07]">
              {["Document", "Type", "Size", "Date", ""].map((h) => (
                <th key={h} className="text-left px-4 py-3">
                  <span style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.14em" }} className="text-[#9b968c] uppercase">{h}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DEMO_DOCS.map((doc, i) => (
              <motion.tr key={doc.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: i * 0.07 }}
                className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-[#d9743a] flex-shrink-0" />
                    <span className="text-sm text-[#f4f1ea]">{doc.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded-full border border-white/[0.07] text-[#9b968c]"
                    style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.55rem", letterSpacing: "0.1em" }}>{doc.type}</span>
                </td>
                <td className="px-4 py-3 text-sm text-[#9b968c]">{doc.size}</td>
                <td className="px-4 py-3 text-sm text-[#9b968c]">{doc.date}</td>
                <td className="px-4 py-3">
                  <button onClick={() => toast.info(`Download ${doc.name}`)}
                    className="flex items-center gap-1 text-[#9b968c] hover:text-[#d9743a] transition-colors"
                    style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.1em" }}>
                    <Download className="w-3.5 h-3.5" /> GET
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
