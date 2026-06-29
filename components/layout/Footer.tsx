"use client";

import Link from "next/link";
import { MessageCircle, Share2, Globe, Radio } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const LINKS = {
  Platform: [
    { label: "Directory", href: "/directory" },
    { label: "Services", href: "/services" },
    { label: "Opportunities", href: "/opportunities" },
    { label: "Store", href: "/store" },
    { label: "Stories", href: "/blog" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Track order", href: "/track" },
    { label: "Sign in", href: "/auth/login" },
    { label: "List your business", href: "/auth/signup" },
  ],
};

const SOCIALS = [
  { Icon: Globe, label: "Facebook", href: "#" },
  { Icon: Share2, label: "Instagram", href: "#" },
  { Icon: Radio, label: "X / Twitter", href: "#" },
  { Icon: MessageCircle, label: "WhatsApp", href: "#" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    toast.success("You're on the list.", {
      description: "We'll be in touch from Britstown.",
    });
    setEmail("");
    setSubmitting(false);
  };

  return (
    <footer className="border-t border-[rgba(44,34,24,0.08)] bg-[#f5f0ea]">
      <div className="horizon" />
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <span
                style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontStyle: "italic" }}
                className="text-2xl font-light text-[#2c2218]"
              >
                Inter<span className="text-[#b07050] not-italic font-semibold">·</span>X
                <span className="text-[#b07050] not-italic font-semibold">·</span>tionsZA
              </span>
            </Link>
            <p className="text-[#8a7968] text-sm leading-relaxed mb-5">
              The Upper Karoo's Regional Connectivity Engine.
              Rooted in the Northern Cape. Open to the world.
            </p>
            <p
              style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.65rem", letterSpacing: "0.14em" }}
              className="text-[#8a7968] uppercase"
            >
              Britstown · 8782
              <br />
              Northern Cape · South Africa
            </p>
            {/* Socials */}
            <div className="flex gap-3 mt-6">
              {SOCIALS.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-full border border-[rgba(44,34,24,0.12)] flex items-center justify-center text-[#8a7968] hover:text-[#2c2218] hover:border-[#b07050] transition-all duration-200"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(LINKS).map(([section, links]) => (
            <div key={section}>
              <p
                style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.18em" }}
                className="text-[#8a7968] uppercase mb-5"
              >
                {section}
              </p>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#8a7968] hover:text-[#2c2218] transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <p
              style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.18em" }}
              className="text-[#8a7968] uppercase mb-5"
            >
              Stay Connected
            </p>
            <p className="text-sm text-[#8a7968] mb-4 leading-relaxed">
              Stories, opportunities, and new members from across the region.
            </p>
            <form onSubmit={handleNewsletter} className="flex flex-col gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="w-full px-3.5 py-2.5 bg-white border border-[rgba(44,34,24,0.1)] rounded-xl text-sm text-[#2c2218] placeholder:text-[#8a7968] focus:outline-none focus:border-[#b07050] transition-colors"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 bg-[#2c2218] hover:bg-[#b07050] disabled:opacity-60 text-[#faf8f4] text-sm font-medium rounded-xl transition-colors duration-200"
              >
                {submitting ? "Sending…" : "Subscribe"}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-[rgba(44,34,24,0.08)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.18em" }}
            className="text-[#8a7968] uppercase"
          >
            © 2025 Inter.X.tionsZA · Built in Britstown
          </p>
          <p
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: "0.95rem", fontStyle: "italic" }}
            className="text-[#8a7968]"
          >
            Welcome · Wamkelekile · Welkom · Re a go amogela
          </p>
        </div>
      </div>
    </footer>
  );
}
