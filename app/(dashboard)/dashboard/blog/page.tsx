"use client";

import { motion } from "framer-motion";
import { BLOG_POSTS } from "@/lib/seed";
import { toast } from "sonner";

export default function DashboardBlogPage() {
  return (
    <div className="p-6 lg:p-10 min-h-screen">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="telemetry text-[#9b968c] mb-1">◦ ADMIN · BLOG</p>
            <h1 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "2rem" }} className="text-[#f4f1ea]">Blog Posts</h1>
          </div>
          <button onClick={() => toast.info("TipTap editor coming soon")}
            className="px-4 py-2.5 bg-[#d9743a] hover:bg-[#b05524] text-white rounded-xl text-sm font-medium transition-colors">
            + New post
          </button>
        </div>
      </motion.div>

      <div className="space-y-3">
        {BLOG_POSTS.map((post, i) => (
          <motion.div key={post.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="card-karoo p-5 flex items-center gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                {post.featured && (
                  <span className="px-2 py-0.5 rounded-full bg-[#f4c772]/15 border border-[#f4c772]/30 text-[#f4c772]"
                    style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.55rem", letterSpacing: "0.1em" }}>FEATURED</span>
                )}
                {post.tags.slice(0, 2).map((tag) => (
                  <span key={tag} className="px-2 py-0.5 rounded-full border border-white/[0.07] text-[#9b968c]"
                    style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.55rem", letterSpacing: "0.1em" }}>{tag}</span>
                ))}
              </div>
              <h3 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1.1rem" }} className="text-[#f4f1ea] mb-0.5">{post.title}</h3>
              <p className="telemetry text-[#9b968c]">{post.author} · {post.authorTown} · {post.readingTime} min · {new Date(post.publishedAt).toLocaleDateString("en-ZA")}</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button onClick={() => toast.info(`Edit: ${post.title}`)}
                className="px-3 py-1.5 rounded-xl border border-white/[0.07] text-[#9b968c] hover:text-[#f4f1ea] text-xs transition-colors"
                style={{ fontFamily: "Geist Mono, monospace", letterSpacing: "0.08em" }}>EDIT</button>
              <button onClick={() => toast.error("Delete post?")}
                className="px-3 py-1.5 rounded-xl border border-white/[0.07] text-[#9b968c] hover:text-red-400 text-xs transition-colors"
                style={{ fontFamily: "Geist Mono, monospace", letterSpacing: "0.08em" }}>DEL</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
