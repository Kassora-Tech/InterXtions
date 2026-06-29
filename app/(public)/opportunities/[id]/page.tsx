import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, MapPin } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { OPPORTUNITIES } from "@/lib/seed";

export async function generateStaticParams() {
  return OPPORTUNITIES.map((o) => ({ id: o.id }));
}

const TYPE_COLORS: Record<string, string> = {
  job: "#d9743a", tender: "#312c66", project: "#9ca77e", initiative: "#f4c772",
};

function daysLeft(deadline: string) {
  const d = Math.ceil((new Date(deadline).getTime() - Date.now()) / 86400000);
  return d > 0 ? `${d} days remaining` : "Deadline passed";
}

export default async function OpportunityDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const opp = OPPORTUNITIES.find((o) => o.id === id);
  if (!opp) notFound();

  return (
    <div className="bg-[#0a0a0f] min-h-screen">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 pt-32 pb-24">
        <Link href="/opportunities" className="inline-flex items-center gap-1.5 text-sm text-[#9b968c] hover:text-[#f4f1ea] transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to board
        </Link>

        <div className="flex items-center gap-3 mb-5 flex-wrap">
          <span className="px-3 py-1.5 rounded-lg text-white text-xs font-medium"
            style={{ fontFamily: "Geist Mono, monospace", letterSpacing: "0.12em", background: TYPE_COLORS[opp.type] }}>
            {opp.type.toUpperCase()}
          </span>
          <span className="flex items-center gap-1.5 text-[#9b968c]"
            style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.65rem", letterSpacing: "0.12em" }}>
            <Clock className="w-3.5 h-3.5" /> {daysLeft(opp.deadline)}
          </span>
          <span className="flex items-center gap-1.5 text-[#9b968c]"
            style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.65rem", letterSpacing: "0.12em" }}>
            <MapPin className="w-3.5 h-3.5" /> {opp.town}
          </span>
        </div>

        <h1 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "clamp(2rem,4vw,3rem)", letterSpacing: "-0.02em" }}
          className="text-[#f4f1ea] mb-3">{opp.title}</h1>

        <p className="text-[#9b968c] mb-8">Posted by <span className="text-[#f4f1ea]">{opp.poster}</span></p>

        {(opp.reward || opp.budget) && (
          <div className="card-karoo p-5 mb-6 inline-flex items-center gap-3">
            <span className="telemetry text-[#9b968c]">{opp.reward ? "COMPENSATION" : "BUDGET"}</span>
            <span style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1.4rem", color: "#f4c772" }}>
              {opp.reward || opp.budget}
            </span>
          </div>
        )}

        <div className="card-karoo p-6 mb-8">
          <p className="telemetry text-[#9b968c] mb-4">◦ DETAILS</p>
          <p className="text-[#9b968c] leading-relaxed">{opp.description}</p>
        </div>

        <div className="flex gap-2 mb-10 flex-wrap">
          {opp.tags.map((tag) => (
            <span key={tag} className="px-2.5 py-1 rounded-full border border-white/[0.07] text-[#9b968c]"
              style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.12em" }}>
              {tag}
            </span>
          ))}
        </div>

        <Link href="/auth/login"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#d9743a] hover:bg-[#b05524] text-white rounded-xl font-medium transition-colors">
          Express interest →
        </Link>
      </div>
      <Footer />
    </div>
  );
}
