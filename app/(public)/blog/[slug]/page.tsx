import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BLOG_POSTS } from "@/lib/seed";

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <div className="bg-[#0a0a0f] min-h-screen">
      <Navbar />

      {/* Hero */}
      <div className="pt-24">
        <div className="h-64 bg-gradient-to-br from-[#312c66] via-[#5a3a5e] to-[#b05524] relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-karoo opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] to-transparent" />
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 pb-24 -mt-8 relative z-10">
        <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-[#9b968c] hover:text-[#f4f1ea] transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> All stories
        </Link>

        {/* Tags */}
        <div className="flex gap-2 mb-5 flex-wrap">
          {post.tags.map((tag) => (
            <span key={tag} className="px-2.5 py-1 rounded-full border border-white/[0.07] text-[#9b968c]"
              style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.12em" }}>
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h1 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "clamp(2rem,4vw,3.25rem)", letterSpacing: "-0.02em", lineHeight: 1.05 }}
          className="text-[#f4f1ea] mb-5">{post.title}</h1>

        {/* Meta */}
        <div className="flex items-center gap-4 mb-10 pb-6 border-b border-white/[0.07]">
          <div>
            <p className="text-sm text-[#f4f1ea] font-medium">{post.author}</p>
            <p className="telemetry text-[#9b968c]">{post.authorTown} · {new Date(post.publishedAt).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" })}</p>
          </div>
          <div className="ml-auto">
            <p className="telemetry text-[#9b968c]">◦ {post.readingTime} MIN READ</p>
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-invert max-w-none">
          {post.content.split("\n\n").map((para, i) => (
            <p key={i} className={`text-[#9b968c] leading-relaxed mb-6 ${i === 0 ? "first-letter:text-[3.5rem] first-letter:font-bold first-letter:float-left first-letter:leading-none first-letter:mr-2 first-letter:text-[#d9743a] first-letter:font-[Barlow_Condensed]" : ""}`}>
              {para}
            </p>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 pt-8 border-t border-white/[0.07] text-center">
          <p className="telemetry text-[#9b968c] mb-4">◦ STAY CONNECTED TO THE KAROO</p>
          <Link href="/auth/signup"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#d9743a] hover:bg-[#b05524] text-white rounded-xl font-medium transition-colors">
            List your business →
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
