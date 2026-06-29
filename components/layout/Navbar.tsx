"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const NAV_LINKS = [
  { label: "Directory", href: "/directory" },
  { label: "Services", href: "/services" },
  { label: "Opportunities", href: "/opportunities" },
  { label: "Store", href: "/store" },
  { label: "Stories", href: "/blog" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#faf8f4]/95 backdrop-blur-md border-b border-[rgba(44,34,24,0.08)] shadow-[0_2px_20px_rgba(44,34,24,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Wordmark */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <span
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontStyle: "italic" }}
            className="text-2xl font-light tracking-wide text-[#2c2218]"
          >
            Inter<span className="text-[#b07050] not-italic font-semibold">·</span>X
            <span className="text-[#b07050] not-italic font-semibold">·</span>tionsZA
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-[#8a7968] hover:text-[#2c2218] transition-colors duration-200 tracking-wider uppercase"
              style={{ fontFamily: "Jost, sans-serif", fontSize: "0.75rem", letterSpacing: "0.12em" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/auth/login"
            className="text-sm text-[#8a7968] hover:text-[#2c2218] transition-colors duration-200"
            style={{ fontFamily: "Jost, sans-serif", fontSize: "0.8rem" }}
          >
            Sign in
          </Link>
          <Link
            href="/auth/signup"
            className="inline-flex items-center px-4 py-2 bg-[#2c2218] hover:bg-[#b07050] text-[#faf8f4] rounded-full font-medium text-sm transition-all duration-300"
            style={{ fontFamily: "Jost, sans-serif", fontSize: "0.8rem", letterSpacing: "0.06em" }}
          >
            List your business
          </Link>
        </div>

        {/* Mobile menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className="md:hidden text-[#8a7968] hover:text-[#2c2218] transition-colors p-1" aria-label="Open menu">
            <Menu className="w-6 h-6" />
          </SheetTrigger>
          <SheetContent
            side="right"
            className="bg-[#faf8f4] border-l border-[rgba(44,34,24,0.08)] w-72 p-0"
          >
            <div className="flex flex-col h-full p-6">
              <div className="flex items-center justify-between mb-10">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontStyle: "italic" }}
                  className="text-2xl font-light text-[#2c2218]"
                >
                  Inter<span className="text-[#b07050] not-italic font-semibold">·</span>X
                  <span className="text-[#b07050] not-italic font-semibold">·</span>tionsZA
                </Link>
                <button
                  onClick={() => setOpen(false)}
                  className="text-[#8a7968] hover:text-[#2c2218] transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-1 flex-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.3 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center py-3 px-3 text-base text-[#8a7968] hover:text-[#2c2218] hover:bg-[rgba(44,34,24,0.04)] rounded-lg transition-all duration-200"
                      style={{ fontFamily: "Jost, sans-serif", letterSpacing: "0.06em" }}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="flex flex-col gap-3 pt-6 border-t border-[rgba(44,34,24,0.08)]">
                <Link
                  href="/auth/login"
                  onClick={() => setOpen(false)}
                  className="text-center py-2.5 text-sm text-[#8a7968] hover:text-[#2c2218] transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  href="/auth/signup"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center w-full py-2.5 bg-[#2c2218] hover:bg-[#b07050] text-[#faf8f4] rounded-full font-medium text-sm transition-colors duration-200"
                >
                  List your business
                </Link>
              </div>

              <div className="pt-6 mt-4">
                <p
                  className="text-center text-[0.6rem] tracking-[0.18em] uppercase text-[#8a7968]"
                  style={{ fontFamily: "Geist Mono, monospace" }}
                >
                  Britstown · Northern Cape
                </p>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </motion.header>
  );
}
