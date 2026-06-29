import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, Star, Clock, Phone, Mail, Globe, CheckCircle2, ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BUSINESSES } from "@/lib/seed";

export async function generateStaticParams() {
  return BUSINESSES.map((b) => ({ slug: b.slug }));
}

export default async function BusinessProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const business = BUSINESSES.find((b) => b.slug === slug);
  if (!business) notFound();

  return (
    <div className="bg-[#0a0a0f] min-h-screen">
      <Navbar />

      {/* Hero band */}
      <div className="pt-24 pb-0">
        <div
          className="h-48 relative"
          style={{
            background: `linear-gradient(135deg, #312c66 0%, #5a3a5e 50%, #b05524 100%)`,
          }}
        >
          <div className="absolute inset-0 bg-grid-karoo opacity-30" />
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#0a0a0f] to-transparent" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-16">
        {/* Back */}
        <Link href="/directory" className="inline-flex items-center gap-1.5 text-sm text-[#9b968c] hover:text-[#f4f1ea] transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to directory
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2 space-y-6">
            {/* Name + badges */}
            <div>
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h1 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "2.5rem", letterSpacing: "-0.02em" }}
                  className="text-[#f4f1ea]">
                  {business.name}
                </h1>
                {business.verified && (
                  <span className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border border-[#9ca77e]/40 text-[#9ca77e]"
                    style={{ fontFamily: "Geist Mono, monospace", letterSpacing: "0.1em" }}>
                    <CheckCircle2 className="w-3 h-3" /> VERIFIED
                  </span>
                )}
                <span className={`text-xs px-2.5 py-1 rounded-full border ${business.open ? "border-[#9ca77e]/30 text-[#9ca77e]" : "border-white/[0.07] text-[#9b968c]"}`}
                  style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.65rem", letterSpacing: "0.1em" }}>
                  {business.open ? "◦ OPEN NOW" : "CLOSED"}
                </span>
              </div>
              <div className="flex items-center gap-3 text-[#9b968c] text-sm mb-3">
                <span className="px-2.5 py-0.5 rounded-full bg-[#1b1b25] border border-white/[0.07] text-xs"
                  style={{ fontFamily: "Geist Mono, monospace", letterSpacing: "0.1em" }}>
                  {business.category}
                </span>
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{business.town}, Northern Cape</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.round(business.rating) ? "text-[#f4c772] fill-[#f4c772]" : "text-[#9b968c]"}`} />
                  ))}
                </div>
                <span className="text-[#9b968c] text-sm">{business.rating} · {business.reviewCount} reviews</span>
              </div>
            </div>

            {/* Description */}
            <div className="card-karoo p-6">
              <p style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.65rem", letterSpacing: "0.18em" }}
                className="text-[#9b968c] uppercase mb-4">◦ ABOUT</p>
              <p className="text-[#9b968c] leading-relaxed">{business.description}</p>
            </div>

            {/* Services */}
            <div className="card-karoo p-6">
              <p style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.65rem", letterSpacing: "0.18em" }}
                className="text-[#9b968c] uppercase mb-4">◦ SERVICES OFFERED</p>
              <div className="flex flex-wrap gap-2">
                {business.services.map((s) => (
                  <span key={s} className="px-3 py-1.5 rounded-xl bg-[#1b1b25] border border-white/[0.07] text-sm text-[#f4f1ea]">{s}</span>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {business.tags.map((tag) => (
                <span key={tag} className="px-2.5 py-1 rounded-full border border-white/[0.07] text-[#9b968c]"
                  style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.12em" }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Contact card */}
            <div className="card-karoo p-5 space-y-4">
              <p style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.65rem", letterSpacing: "0.18em" }}
                className="text-[#9b968c] uppercase">◦ CONTACT</p>
              <div className="space-y-3">
                <a href={`tel:${business.phone}`} className="flex items-center gap-3 text-sm text-[#9b968c] hover:text-[#f4f1ea] transition-colors">
                  <Phone className="w-4 h-4 text-[#d9743a]" />{business.phone}
                </a>
                <a href={`mailto:${business.email}`} className="flex items-center gap-3 text-sm text-[#9b968c] hover:text-[#f4f1ea] transition-colors">
                  <Mail className="w-4 h-4 text-[#d9743a]" />{business.email}
                </a>
                {business.website && (
                  <a href={`https://${business.website}`} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-[#9b968c] hover:text-[#f4f1ea] transition-colors">
                    <Globe className="w-4 h-4 text-[#d9743a]" />{business.website}
                  </a>
                )}
                <div className="flex items-center gap-3 text-sm text-[#9b968c]">
                  <Clock className="w-4 h-4 text-[#d9743a]" />{business.hours}
                </div>
              </div>
              <div className="flex flex-col gap-2 pt-2 border-t border-white/[0.05]">
                <Link href="/auth/login"
                  className="w-full flex items-center justify-center py-2.5 bg-[#d9743a] hover:bg-[#b05524] text-white rounded-xl text-sm font-medium transition-colors">
                  Message
                </Link>
                <Link href="/auth/login"
                  className="w-full flex items-center justify-center py-2.5 border border-white/[0.07] hover:border-[#d9743a]/40 text-[#f4f1ea] rounded-xl text-sm font-medium transition-colors">
                  Book appointment
                </Link>
              </div>
            </div>

            {/* Telemetry card */}
            <div className="card-karoo p-5">
              <p style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.65rem", letterSpacing: "0.18em" }}
                className="text-[#9b968c] uppercase mb-3">◦ SIGNAL DATA</p>
              <div className="space-y-2">
                {[
                  { label: "MEMBER SINCE", value: business.memberSince },
                  { label: "ENQUIRIES", value: business.enquiries.toString() },
                  { label: "RATING", value: `${business.rating}/5.0` },
                  { label: "REVIEWS", value: business.reviewCount.toString() },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between">
                    <span style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.14em" }}
                      className="text-[#9b968c] uppercase">{item.label}</span>
                    <span style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem" }}
                      className="text-[#f4c772]">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
