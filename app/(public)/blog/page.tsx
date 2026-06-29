"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BLOG_POSTS } from "@/lib/seed";

export default function BlogPage() {
  const featured = BLOG_POSTS.find((p) => p.featured);
  const rest = BLOG_POSTS.filter((p) => !p.featured);

  return (
    <div className="bg-[#0a0a0f] min-h-screen">
      <Navbar />

      <section className="pt-32 pb-12 px-6 max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="telemetry text-[#9ca77e] mb-4">◦ REGIONAL STORYTELLING</p>
          <h1 className="text-display mb-4">The people and ideas<br />shaping the Upper Karoo.</h1>
        </motion.div>
      </section>

      {/* Featured */}
      {featured && (
        <section className="max-w-7xl mx-auto px-6 mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
            <Link href={`/blog/${featured.slug}`} className="block group">
              <div className="card-karoo overflow-hidden">
                <div className="h-72 bg-gradient-to-br from-[#312c66]/60 to-[#b05524]/30 relative">
                  <div className="absolute inset-0 bg-grid-karoo opacity-20" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex gap-2 mb-3 flex-wrap">
                      {featured.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-1 rounded-full bg-black/40 border border-white/[0.15] text-[#f4f1ea]"
                          style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.12em" }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h2 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "clamp(1.5rem,3vw,2.5rem)", letterSpacing: "-0.02em" }}
                      className="text-[#f4f1ea] group-hover:text-[#f4c772] transition-colors duration-200">
                      {featured.title}
                    </h2>
                  </div>
                </div>
                <div className="p-6 flex flex-col md:flex-row md:items-center gap-4">
                  <p className="text-[#9b968c] leading-relaxed flex-1">{featured.excerpt}</p>
                  <div className="flex-shrink-0 flex items-center gap-4">
                    <div>
                      <p className="text-sm text-[#f4f1ea]">{featured.author}</p>
                      <p className="text-xs text-[#9b968c]">{featured.authorTown}</p>
                    </div>
                    <p className="telemetry text-[#9b968c]">{featured.readingTime} MIN</p>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        </section>
      )}

      {/* Story grid */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rest.map((post, i) => (
            <motion.div key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}>
              <Link href={`/blog/${post.slug}`} className="block group h-full">
                <div className="card-karoo overflow-hidden h-full flex flex-col">
                  <div className="h-44 bg-gradient-to-br from-[#312c66]/40 to-[#b05524]/20 relative">
                    <div className="absolute bottom-3 left-3 telemetry text-[#9ca77e]">◦ {post.readingTime} MIN READ</div>
                  </div>
                  <div className="p-5 flex flex-col flex-1 gap-3">
                    <div className="flex gap-2 flex-wrap">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="px-2 py-0.5 rounded-full border border-white/[0.07] text-[#9b968c]"
                          style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.12em" }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1.2rem" }}
                      className="text-[#f4f1ea] group-hover:text-[#f4c772] transition-colors duration-200">
                      {post.title}
                    </h3>
                    <p className="text-[#9b968c] text-sm leading-relaxed line-clamp-2 flex-1">{post.excerpt}</p>
                    <div className="flex justify-between items-center pt-2 border-t border-white/[0.05]">
                      <p className="text-[#9b968c] text-xs">{post.author} · {post.authorTown}</p>
                      <p className="telemetry text-[#9b968c]">{new Date(post.publishedAt).toLocaleDateString("en-ZA", { day: "numeric", month: "short" })}</p>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
